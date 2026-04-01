import { createBrowserRouter, Navigate } from 'react-router'
import PublicLayout from './layouts/PublicLayout'
import AppLayout from './layouts/AppLayout'

import LandingPage from './pages/landing/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import QuestsOverviewPage from './pages/quests/QuestsOverviewPage'
import CourseListPage from './pages/courses/CourseListPage'
import CourseDetailPage from './pages/courses/CourseDetailPage'
import WebinarListPage from './pages/webinars/WebinarListPage'
import WebinarDetailPage from './pages/webinars/WebinarDetailPage'
import ProjectListPage from './pages/projects/ProjectListPage'
import ProjectDetailPage from './pages/projects/ProjectDetailPage'
import ProjectSubmitPage from './pages/projects/ProjectSubmitPage'
import ContestListPage from './pages/contests/ContestListPage'
import ContestDetailPage from './pages/contests/ContestDetailPage'
import BlogListPage from './pages/blog/BlogListPage'
import BlogArticlePage from './pages/blog/BlogArticlePage'
import PodcastListPage from './pages/podcasts/PodcastListPage'
import PodcastEpisodePage from './pages/podcasts/PodcastEpisodePage'
import GrantListPage from './pages/grants/GrantListPage'
import GrantApplicationPage from './pages/grants/GrantApplicationPage'
import ResearchFormPage from './pages/research/ResearchFormPage'
import SchoolDashboardPage from './pages/school/SchoolDashboardPage'
import MyClassroomsPage from './pages/school/MyClassroomsPage'
import MySchoolPage from './pages/school/MySchoolPage'
import SchoolRegistrationPage from './pages/school/SchoolRegistrationPage'
import ProfilePage from './pages/profile/ProfilePage'

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/prihlasenie', element: <LoginPage /> },
      { path: '/registracia', element: <RegisterPage /> },
    ],
  },
  {
    element: <AppLayout />,
    children: [
      { path: '/prehlad', element: <DashboardPage /> },
      { path: '/questy', element: <QuestsOverviewPage /> },
      { path: '/kurzy', element: <CourseListPage /> },
      { path: '/kurzy/:courseId', element: <CourseDetailPage /> },
      { path: '/webinare', element: <WebinarListPage /> },
      { path: '/webinare/:webinarId', element: <WebinarDetailPage /> },
      { path: '/projekty', element: <ProjectListPage /> },
      { path: '/projekty/novy', element: <ProjectSubmitPage /> },
      { path: '/projekty/:projectId', element: <ProjectDetailPage /> },
      { path: '/sutaze', element: <ContestListPage /> },
      { path: '/sutaze/:contestId', element: <ContestDetailPage /> },
      { path: '/blog', element: <BlogListPage /> },
      { path: '/blog/:articleId', element: <BlogArticlePage /> },
      { path: '/podcasty', element: <PodcastListPage /> },
      { path: '/podcasty/:episodeId', element: <PodcastEpisodePage /> },
      { path: '/granty', element: <GrantListPage /> },
      { path: '/granty/:grantId/ziadost', element: <GrantApplicationPage /> },
      { path: '/vyskum', element: <ResearchFormPage /> },
      { path: '/nastenka-skoly', element: <SchoolDashboardPage /> },
      { path: '/moje-triedy', element: <MyClassroomsPage /> },
      { path: '/moja-skola', element: <MySchoolPage /> },
      { path: '/moja-skola/registracia', element: <SchoolRegistrationPage /> },
      { path: '/profil', element: <ProfilePage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])
