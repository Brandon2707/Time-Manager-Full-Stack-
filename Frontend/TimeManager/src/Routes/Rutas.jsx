import React, { PureComponent } from 'react'
import Login from "../components/auth/Login";
import Register from "../components/auth/Register";
import DashboardMain from "../components/dashboard/DashboardMain";
import ChatMain from "../components/chat/ChatMain";
import ExerciseMain from "../components/exercise/ExerciseMain";
import StudyMain from "../components/study/StudyMain";
import HomeTasksMain from "../components/tasks/HomeTaskMain";
import CalendarMain from "../components/calendar/CalendarMain";
import StatisticsMain from "../components/statistics/StatisticsMain";
import AdminMain from "../components/admin/AdminMain";

import Header from "../components/layout/Header";
import MainSidebar from "../components/layout/MainSidebar";

function Rutas() {
  return (
    <Router>
      <div className="flex h-screen w-full">
        <MainSidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="flex-1 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<DashboardMain />} />
              <Route path="/chat" element={<ChatMain />} />
              <Route path="/exercise" element={<ExerciseMain />} />
              <Route path="/study" element={<StudyMain />} />
              <Route path="/tasks" element={<HomeTasksMain />} />
              <Route path="/calendar" element={<CalendarMain />} />
              <Route path="/statistics" element={<StatisticsMain />} />
              <Route path="/admin" element={<AdminMain />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
      );
}

export default Rutas;