const express = require('express');
const User = require('../models/User');
const Village = require('../models/Village');
const Complaint = require('../models/Complaint');
const Application = require('../models/Application');
const { getMongoConnected, JsonStore } = require('../config/db');
const { supabaseAdmin, isConfigured, isAdminAvailable, getReadClient } = require('../config/supabase');

const router = express.Router();
const userStore = new JsonStore('users');
const villageStore = new JsonStore('villages');
const complaintStore = new JsonStore('complaints');
const appStore = new JsonStore('applications');

// GET /api/stats
router.get('/', async (req, res) => {
  try {
    const localVillages = villageStore.getAll();
    const localComplaints = complaintStore.getAll();
    const localApps = appStore.getAll();
    const localUsers = userStore.getAll();

    const fallbackStats = {
      villages: localVillages.length,
      complaints: localComplaints.length,
      applications: localApps.length,
      users: localUsers.length,
      completedProjects: localVillages.filter(v => v.status === 'Completed').length
    };

    const readClient = getReadClient();
    if (isConfigured && readClient) {
      try {
        const [villagesRes, complaintsRes, completedRes] = await Promise.all([
          readClient.from('villages').select('*', { count: 'exact', head: true }),
          readClient.from('complaints').select('*', { count: 'exact', head: true }),
          readClient.from('villages').select('*', { count: 'exact', head: true }).eq('status', 'Completed')
        ]);

        let appsCount = fallbackStats.applications;
        let usersCount = fallbackStats.users;
        if (isAdminAvailable()) {
          const [appsRes, profilesRes] = await Promise.all([
            supabaseAdmin.from('applications').select('*', { count: 'exact', head: true }),
            supabaseAdmin.from('profiles').select('*', { count: 'exact', head: true })
          ]);
          if (!appsRes.error && typeof appsRes.count === 'number') appsCount = appsRes.count;
          if (!profilesRes.error && typeof profilesRes.count === 'number') usersCount = profilesRes.count;
        }

        const sbVillages = (!villagesRes.error && typeof villagesRes.count === 'number') ? villagesRes.count : 0;
        const useLocalVillages = sbVillages <= 46 && localVillages.length > 46;

        const stats = {
          villages: useLocalVillages ? localVillages.length : (sbVillages || localVillages.length),
          complaints: (!complaintsRes.error && typeof complaintsRes.count === 'number') ? complaintsRes.count : fallbackStats.complaints,
          applications: appsCount,
          users: usersCount,
          completedProjects: useLocalVillages
            ? fallbackStats.completedProjects
            : ((!completedRes.error && typeof completedRes.count === 'number') ? completedRes.count : fallbackStats.completedProjects)
        };

        return res.json({ success: true, data: stats });
      } catch (sbErr) {
        console.warn('Supabase stats query failed, using fallback counts:', sbErr.message);
      }
    }

    const isMongo = getMongoConnected();
    if (isMongo) {
      const [villages, complaints, applications, users, completedProjects] = await Promise.all([
        Village.countDocuments(),
        Complaint.countDocuments(),
        Application.countDocuments(),
        User.countDocuments(),
        Village.countDocuments({ status: 'Completed' })
      ]);
      return res.json({ success: true, data: { villages, complaints, applications, users, completedProjects } });
    }

    return res.json({ success: true, data: fallbackStats });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
