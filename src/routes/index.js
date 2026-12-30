import 'react-native-gesture-handler';

import React, { useRef, useCallback } from 'react';

import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
} from 'react-native';

import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
} from '@react-navigation/native';

import { createStackNavigator } from '@react-navigation/stack';

import { useTheme } from '../theme/themeContext.jsx';

import { posthog } from '../config/posthog.js';
import { PostHogProvider } from 'posthog-react-native';

import NetworkStatus from '../components/network-status/index.jsx';

import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from '../query/query-client.js';

import '../query/online-manager.js';

import { AlertProvider } from '../components/alerts/index.jsx';

// Auth
import Login from '../screens/login/index.jsx';
import SignUp from '../screens/signup/index.jsx';
import SendEmail from '../screens/forgot-password/send-email.jsx';
import EnterOtp from '../screens/forgot-password/enter-otp.jsx';
import ChangePassword from '../screens/forgot-password/change-password.jsx';

// Shared
import Language from '../screens/language/index.jsx';
import Theme from '../screens/theme/index.jsx';
import Help from '../screens/help/index.jsx';
import Privacy from '../screens/privacy/index.jsx';
import About from '../screens/about/index.jsx';
import DownloadData from '../screens/download-data/index.jsx';
import MemberList from '../components/member-list/index.jsx';
import TeamDetail from '../screens/students/campus/views/sports/team-detail/index.jsx';
import Fixtures from '../screens/students/campus/views/sports/fixtures/index.jsx';
import Accounts from '../screens/accounts/index.jsx';

// Student
import StudentDashboard from '../screens/students/dashboard/index.jsx';
import StudentClasses from '../screens/students/classes/index.jsx';
import StudentClassDetail from '../screens/students/classes/class-detail/index.jsx';
import StudentMaterials from '../screens/students/materials/index.jsx';
import StudentMaterialsDetail from '../screens/students/materials/detail/index.jsx';
import StudentGrades from '../screens/students/grades/index.jsx';
import StudentAttendance from '../screens/students/attendance/index.jsx';
import StudentTasks from '../screens/students/tasks/index.jsx';
import StudentTaskDetail from '../screens/students/tasks/task-detail/index.jsx';
import StudentProfile from '../screens/students/profile/index.jsx';
import StudentProfileEdit from '../screens/students/profile/edit/index.jsx';
import StudentNotifications from '../screens/students/notifications/index.jsx';
import StudentFullReport from '../screens/students/full-report/index.jsx';
import StudentClubs from '../screens/students/clubs/index.jsx';
import StudentClubsDetail from '../screens/students/clubs/detail/index.jsx';
import StudentRevision from '../screens/students/revision/index.jsx';
import StudentPastPapers from '../screens/students/past-papers/index.jsx';
import StudentPastPapersDetail from '../screens/students/past-papers/detail/index.jsx';
import StudentPastPaperAttempt from '../screens/students/past-papers/attempt/index.jsx';
import StudentPastPaperReview from '../screens/students/past-papers/review/index.jsx';
import StudentAiTutor from '../screens/students/ai-tutor/index.jsx';
import StudentFlashcards from '../screens/students/flashcards/index.jsx';
import StudentFlashcardsReview from '../screens/students/flashcards/review/index.jsx';
import StudentProgress from '../screens/students/progress/index.jsx';
import StudentCampus from '../screens/students/campus/index.jsx';

// Teacher
import TeacherDashboard from '../screens/teachers/dashboard/index.jsx';
import TeacherTasks from '../screens/teachers/tasks/index.jsx';
import TeacherTaskDetail from '../screens/teachers/tasks/task-detail/index.jsx';
import TeacherTaskForm from '../screens/teachers/tasks/task-form/index.jsx';
import TeacherClasses from '../screens/teachers/classes/index.jsx';
import TeacherClassDetail from '../screens/teachers/classes/class-detail/index.jsx';
import TeacherProfile from '../screens/teachers/profile/index.jsx';
import TeacherProfileEdit from '../screens/teachers/profile/edit/index.jsx';
import TeacherNotifications from '../screens/teachers/notifications/index.jsx';
import TeacherClubs from '../screens/teachers/clubs/index.jsx';
import TeacherClubsDetail from '../screens/teachers/clubs/detail/index.jsx';
import TeacherClubManage from '../screens/teachers/clubs/manage/index.jsx';
import TeacherClubAttendace from '../screens/teachers/clubs/attendance/index.jsx';
import TeacherClubAnnouncements from '../screens/teachers/clubs/announcement/index.jsx';
import TeacherClubAnnoucementsForm from '../screens/teachers/clubs/announcement/form/index.jsx';
import TeacherClubEvent from '../screens/teachers/clubs/event/index.jsx';
import TeacherResources from '../screens/teachers/resources/index.jsx';
import TeacherMaterialsCreate from '../screens/teachers/resources/materials/form/index.jsx';
import TeacherMaterialDetail from '../screens/teachers/resources/materials/detail/index.jsx';
import TeacherQuestionCreate from '../screens/teachers/resources/question-bank/form/index.jsx';
import TeacherResponsibilites from '../screens/teachers/responsibilities/index.jsx';
import TeacherAttendance from '../screens/teachers/attendance/mark/index.jsx';
import TeacherGrades from '../screens/teachers/grades/report/index.jsx';
import TeacherDepartmentTeachers from '../screens/teachers/department/teachers/index.jsx';
import TeacherDepartmentSchemes from '../screens/teachers/department/schemes/index.jsx';
import TeacherDepartmentPerformance from '../screens/teachers/department/performance/index.jsx';
import TeacherDormRollCall from '../screens/teachers/dorm/roll-call/index.jsx';
import TeacherDormInspection from '../screens/teachers/dorm/inspection/index.jsx';
import TeacherDormIncident from '../screens/teachers/dorm/incident/index.jsx';
import TeacherExtendedTimetable from '../screens/teachers/extended-timetable/index.jsx';
import TeacherFinances from '../screens/teachers/finances/index.jsx';

const Stack = createStackNavigator();

const SCREEN_OPTIONS = {
  headerShown: false,
};

function Navigator() {
  const { colors, isDark } = useTheme();

  // Navigation reference
  const navigationRef = useRef(null);

  // Previously visited screen
  const previousRouteName = useRef(null);

  // Initial screen tracking
  const handleNavigationReady = useCallback(() => {
    const currentRoute = navigationRef.current?.getCurrentRoute();

    if (!currentRoute) return;

    previousRouteName.current = currentRoute.name;

    posthog.screen(currentRoute.name, {
      screen_name: currentRoute.name,
      navigation_event: 'initial_screen',
    });
  }, []);

  // Screen transition tracking
  const handleNavigationChange = useCallback(() => {
    const currentRoute = navigationRef.current?.getCurrentRoute();

    if (!currentRoute) return;

    const currentRouteName = currentRoute.name;
    const previousRoute = previousRouteName.current;

    // Avoid duplicate events
    if (previousRoute === currentRouteName) return;

    posthog.screen(currentRouteName, {
      screen_name: currentRouteName,
      previous_screen: previousRoute,
      navigation_event: 'screen_transition',
    });

    previousRouteName.current = currentRouteName;
  }, []);

  return (
    <SafeAreaView
      style={[
        styles.root,
        { backgroundColor: colors.bg },
      ]}
    >
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
      />

      <NetworkStatus />

      <QueryClientProvider client={queryClient}>
        <PostHogProvider
          client={posthog}
          autocapture={{
            captureLifecycleEvents: true,
            captureScreens: true,
            captureTouches: true,
          }}
        >
          <NavigationContainer
            ref={navigationRef}
            theme={isDark ? DarkTheme : DefaultTheme}
            onReady={handleNavigationReady}
            onStateChange={handleNavigationChange}
          >
            <AlertProvider>
              <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                  headerShown: true,
                  headerStyle: {
                    backgroundColor: colors.bg,
                  },
                  headerTintColor: colors.fg,
                }}
              >
                {/* Auth */}
                <Stack.Screen name="Login" component={Login} options={SCREEN_OPTIONS} />
                <Stack.Screen name="SignUp" component={SignUp} options={SCREEN_OPTIONS} />
                <Stack.Screen name="SendEmail" component={SendEmail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="EnterOtp" component={EnterOtp} options={SCREEN_OPTIONS} />
                <Stack.Screen name="ChangePassword" component={ChangePassword} options={SCREEN_OPTIONS} />

                {/* Shared */}
                <Stack.Screen name="Language" component={Language} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Theme" component={Theme} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Help & Support" component={Help} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Privacy Policy" component={Privacy} options={SCREEN_OPTIONS} />
                <Stack.Screen name="About" component={About} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Download my data" component={DownloadData} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Member-List" component={MemberList} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Accounts" component={Accounts} options={SCREEN_OPTIONS} />

                {/* Campus */}
                <Stack.Screen name="Team-Detail" component={TeamDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Fixtures" component={Fixtures} options={SCREEN_OPTIONS} />

                {/* Student */}
                <Stack.Screen name="Student-Dashboard" component={StudentDashboard} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Classes" component={StudentClasses} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Classes-Detail" component={StudentClassDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Materials" component={StudentMaterials} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Materials-Detail" component={StudentMaterialsDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Grades" component={StudentGrades} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Attendance" component={StudentAttendance} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Tasks" component={StudentTasks} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Tasks-Detail" component={StudentTaskDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Profile" component={StudentProfile} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Profile-Edit" component={StudentProfileEdit} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Notifications" component={StudentNotifications} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Full-Report" component={StudentFullReport} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Clubs" component={StudentClubs} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Clubs-Detail" component={StudentClubsDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Revision" component={StudentRevision} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Past-Papers" component={StudentPastPapers} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Past-Papers-Detail" component={StudentPastPapersDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Past-Papers-Attempt" component={StudentPastPaperAttempt} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Past-Papers-Review" component={StudentPastPaperReview} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Ai-Tutor" component={StudentAiTutor} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Flashcards" component={StudentFlashcards} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Flashcards-Review" component={StudentFlashcardsReview} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Revision-Progress" component={StudentProgress} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Student-Campus" component={StudentCampus} options={SCREEN_OPTIONS} />

                {/* Teacher */}
                <Stack.Screen name="Teacher-Dashboard" component={TeacherDashboard} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Tasks" component={TeacherTasks} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Task-Detail" component={TeacherTaskDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Tasks-Create" component={TeacherTaskForm} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Tasks-Edit" component={TeacherTaskForm} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Classes" component={TeacherClasses} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Class-Detail" component={TeacherClassDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Profile" component={TeacherProfile} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Profile-Edit" component={TeacherProfileEdit} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Notifications" component={TeacherNotifications} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Clubs" component={TeacherClubs} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Club-Detail" component={TeacherClubsDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Club-Manage" component={TeacherClubManage} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Club-Attendance" component={TeacherClubAttendace} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Club-Announcements" component={TeacherClubAnnouncements} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Club-Announcements-Form" component={TeacherClubAnnoucementsForm} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Club-Event" component={TeacherClubEvent} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Resources" component={TeacherResources} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Materials-Form" component={TeacherMaterialsCreate} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Material-Detail" component={TeacherMaterialDetail} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Question-Form" component={TeacherQuestionCreate} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Responsibilities" component={TeacherResponsibilites} options={SCREEN_OPTIONS} />

                {/* Teacher management */}
                <Stack.Screen name="Teacher-Attendance-Mark" component={TeacherAttendance} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Grades-Report" component={TeacherGrades} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Department-Teachers" component={TeacherDepartmentTeachers} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Department-Schemes" component={TeacherDepartmentSchemes} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Department-Performance" component={TeacherDepartmentPerformance} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Dorm-RollCall" component={TeacherDormRollCall} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Dorm-Inspection" component={TeacherDormInspection} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Dorm-Incident" component={TeacherDormIncident} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Extended-Timetable" component={TeacherExtendedTimetable} options={SCREEN_OPTIONS} />
                <Stack.Screen name="Teacher-Finances" component={TeacherFinances} options={SCREEN_OPTIONS} />

              </Stack.Navigator>
            </AlertProvider>
          </NavigationContainer>
        </PostHogProvider>
      </QueryClientProvider>
    </SafeAreaView>
  );
}

export default Navigator;

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});