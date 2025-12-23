// import { useEffect, useState } from "react";
// import API from "../api/api";
// import TaskList from "../components/TaskList";
// import FeatureBalls from "../components/FeatureBalls";
// import HowItWorks from "../components/HowItWorks";
// import { motion } from "framer-motion";

// export default function Home() {
//   const [tasks, setTasks] = useState([]);

//   function loadTasks() {
//     API.get("/tasks/list").then(res => setTasks(res.data));
//   }

//   useEffect(() => { loadTasks(); }, []);

//   function deleteTask(id) {
//     API.delete(`/tasks/delete/${id}`).then(loadTasks);
//   }

//   function completeTask(id) {
//     API.put(`/tasks/complete/${id}`).then(loadTasks);
//   }

//   return (
//     <div className="container">
//       {/* HERO */}
//       <motion.div
//         className="hero"
//         initial={{ opacity: 0, y: -40 }}
//         animate={{ opacity: 1, y: 0 }}
//       >
//         <h1>INFYWAY</h1>
//         <p>Automated Task Reminder & Tracking System</p>
//       </motion.div>

//       <FeatureBalls />
//       <HowItWorks />

//       <h2 className="page-title">All Tasks</h2>
//       <TaskList tasks={tasks} onDelete={deleteTask} onComplete={completeTask} />
//     </div>
//   );
// }


import { motion } from "framer-motion";
import FeatureBalls from "../components/FeatureBalls";
import HowItWorks from "../components/HowItWorks";

export default function Home() {
  return (
    <div className="container">
      {/* HERO */}
      <motion.div
        className="hero"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>MyWays</h1>
        <p>Automated Task Reminder & Tracking System</p>
      </motion.div>

      <FeatureBalls />
      <HowItWorks />
    </div>
  );
}
