package com.capacityconnect.backend.config;

import com.capacityconnect.backend.model.*;
import com.capacityconnect.backend.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final TrainingSessionRepository trainingSessionRepository;
    private final AssessmentRepository assessmentRepository;
    private final AssessmentResultRepository assessmentResultRepository;
    private final LibraryResourceRepository libraryResourceRepository;
    private final AnnouncementRepository announcementRepository;

    public DataInitializer(
            UserRepository userRepository,
            CourseRepository courseRepository,
            TrainingSessionRepository trainingSessionRepository,
            AssessmentRepository assessmentRepository,
            AssessmentResultRepository assessmentResultRepository,
            LibraryResourceRepository libraryResourceRepository,
            AnnouncementRepository announcementRepository) {
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
        this.trainingSessionRepository = trainingSessionRepository;
        this.assessmentRepository = assessmentRepository;
        this.assessmentResultRepository = assessmentResultRepository;
        this.libraryResourceRepository = libraryResourceRepository;
        this.announcementRepository = announcementRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedCourses();
        seedTrainings();
        seedAssessments();
        seedAssessmentResults();
        seedLibrary();
        seedAnnouncements();
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;

        User learner = new User("Alex Johnson", "learner@capacityconnect.gov.in", "demo12345", "Learner", "Public Administration & Governance", "Capacity Connect Portal", "Active", true, false);
        learner.setGreeting("Good morning");
        learner.setSubtitle("Continue building your skills and strengthening your capabilities.");
        userRepository.save(learner);

        User trainer = new User("Sarah Williams", "trainer@capacityconnect.gov.in", "demo12345", "Trainer", "Learning & Development Division", "Capacity Connect Portal", "Active", true, false);
        trainer.setGreeting("Good morning");
        trainer.setSubtitle("Track your learners, schedule sessions, and evaluate assessments.");
        userRepository.save(trainer);

        User admin = new User("Kavya Reddy", "admin@capacityconnect.gov.in", "demo12345", "Admin", "IT Administration & Capacity Building", "Capacity Connect Portal", "Active", true, false);
        admin.setGreeting("Good morning");
        admin.setSubtitle("Oversee capacity building programs, user management, and system analytics.");
        userRepository.save(admin);

        userRepository.save(new User("Priya Sharma", "priya.sharma@gov.in", "demo12345", "Learner", "Finance Division", "Capacity Connect Portal", "Active", false, false));
        userRepository.save(new User("Rajesh Kumar", "rajesh.kumar@gov.in", "demo12345", "Trainer", "HR & Learning", "Capacity Connect Portal", "Active", false, false));
        userRepository.save(new User("Dr. Anita Desai", "a.desai@gov.in", "demo12345", "Trainer", "Digital Services", "Capacity Connect Portal", "Active", false, false));
    }

    private void seedCourses() {
        if (courseRepository.count() > 0) return;

        Course c1 = new Course("Leadership Fundamentals", "Leadership", "Intermediate", "Leadership & Strategic Communication", "Develop practical leadership competencies and governance strategies.", "Basic administrative experience.", "12 hours", "Sarah Williams", "trainer@capacityconnect.gov.in", 38, 62, false);
        c1.addModule(new CourseModule("Module 1: Principles of Strategic Leadership", "2.5 hrs", "Core leadership frameworks and ethics."));
        c1.addModule(new CourseModule("Module 2: Decision Making under Uncertainty", "3.0 hrs", "Risk assessment and tactical leadership."));
        c1.addModule(new CourseModule("Module 3: Conflict Resolution & Team Alignment", "3.5 hrs", "Empathetic communication and mediation."));
        c1.addModule(new CourseModule("Module 4: Governance Case Studies", "3.0 hrs", "Real-world administrative challenges."));
        courseRepository.save(c1);

        Course c2 = new Course("Digital Transformation in Public Services", "Digital Services", "Advanced", "Digital Governance & Technology", "Master citizen-centric portals, data privacy standards, and API architectures.", "None.", "15 hours", "Dr. Anita Desai", "a.desai@gov.in", 68, 82, false);
        c2.addModule(new CourseModule("Module 1: Citizen-Centric Portal Architecture", "4.0 hrs", "UI/UX standards for public services."));
        c2.addModule(new CourseModule("Module 2: Data Security & Governance", "5.0 hrs", "DPDP Act compliance and encryption."));
        c2.addModule(new CourseModule("Module 3: AI & Automation in Public Sector", "6.0 hrs", "AI implementations in citizen service delivery."));
        courseRepository.save(c2);

        Course c3 = new Course("Project Management Essentials", "Management", "Intermediate", "Project Execution & Planning", "Key tools for managing public sector infrastructure projects on time and budget.", "Basic project familiarity.", "10 hours", "Rajesh Kumar", "rajesh.kumar@gov.in", 42, 55, false);
        c3.addModule(new CourseModule("Module 1: Scope & Milestone Definition", "3.0 hrs", "WBS creation and timelines."));
        c3.addModule(new CourseModule("Module 2: Public Procurement & Budget Audit", "4.0 hrs", "Tender evaluation and audit standards."));
        c3.addModule(new CourseModule("Module 3: Stakeholder Reporting & KPIs", "3.0 hrs", "Executive status reporting."));
        courseRepository.save(c3);
    }

    private void seedTrainings() {
        if (trainingSessionRepository.count() > 0) return;

        TrainingSession t1 = new TrainingSession("Leadership Development Workshop", "Sep 12, 2026", "10:00 AM - 1:00 PM", "Online (MS Teams)", "Virtual Room 1", 30, "Sarah Williams", "trainer@capacityconnect.gov.in", "Interactive leadership scenario exercise and group discussion.", false);
        t1.setParticipants(28);
        trainingSessionRepository.save(t1);

        TrainingSession t2 = new TrainingSession("Public Financial Governance & Audit", "Sep 18, 2026", "02:00 PM - 05:00 PM", "Hybrid", "Main Auditorium & Virtual", 40, "Rajesh Kumar", "rajesh.kumar@gov.in", "Budget allocation policies and compliance auditing.", false);
        t2.setParticipants(22);
        trainingSessionRepository.save(t2);

        TrainingSession t3 = new TrainingSession("Digital Transformation Bootcamp", "Sep 25, 2026", "09:30 AM - 04:30 PM", "Online (MS Teams)", "Virtual Lab 2", 50, "Dr. Anita Desai", "a.desai@gov.in", "Hands-on workshop on API integrations and public service automation.", false);
        t3.setParticipants(35);
        trainingSessionRepository.save(t3);
    }

    private void seedAssessments() {
        if (assessmentRepository.count() > 0) return;

        Assessment a1 = new Assessment("Leadership Fundamentals Assessment", "Leadership Fundamentals", 20, 70, "Intermediate", "Leadership & Strategic Communication", "Evaluate strategic governance, conflict resolution, and leadership skills.", "2026-09-15", "Sarah Williams", "trainer@capacityconnect.gov.in", false);
        
        Question q1 = new Question(
            "Which leadership style is most effective for a team of highly skilled experts?",
            "single",
            Arrays.asList("Autocratic — strict oversight", "Delegative — empower team members to make decisions", "Laissez-faire — no feedback", "Bureaucratic — follow rigid rules"),
            Arrays.asList(1),
            "Delegative leadership empowers domain experts while offering strategic support."
        );
        Question q2 = new Question(
            "What is the primary purpose of a team vision statement?",
            "single",
            Arrays.asList("To outline individual daily tasks", "To align team members towards a shared future direction", "To document past quarterly budgets", "To set strict disciplinary rules"),
            Arrays.asList(1),
            "A vision statement provides a shared long-term direction."
        );
        Question q3 = new Question(
            "Which key competencies support conflict resolution in public administration?",
            "multiple",
            Arrays.asList("Active empathetic listening", "Impartial statutory mediation", "Unilateral decision override", "Avoiding direct communication"),
            Arrays.asList(0, 1),
            "Active listening and impartial mediation resolve disputes effectively."
        );

        a1.addQuestion(q1);
        a1.addQuestion(q2);
        a1.addQuestion(q3);
        assessmentRepository.save(a1);

        Assessment a2 = new Assessment("Digital Governance Readiness Assessment", "Digital Transformation in Public Services", 25, 70, "Advanced", "Digital Governance", "Test knowledge of public cloud security, DPDP compliance, and portal UX.", "2026-09-20", "Dr. Anita Desai", "a.desai@gov.in", false);
        a2.addQuestion(new Question(
            "Which law regulates data privacy in digital government services?",
            "single",
            Arrays.asList("Digital Personal Data Protection (DPDP) Act", "Information Technology Act 2000", "Public Records Act", "Right to Information Act"),
            Arrays.asList(0),
            "DPDP Act mandates statutory user data privacy."
        ));
        assessmentRepository.save(a2);
    }

    private void seedAssessmentResults() {
        if (assessmentResultRepository.count() > 0) return;

        assessmentResultRepository.save(new AssessmentResult(
            1L, "Leadership Fundamentals Assessment", "Leadership Fundamentals",
            "Alex Johnson", "learner@capacityconnect.gov.in",
            "Sarah Williams", "trainer@capacityconnect.gov.in",
            80, 70, true, 5, 4, "Aug 29, 2026"
        ));

        assessmentResultRepository.save(new AssessmentResult(
            2L, "Digital Governance Readiness Assessment", "Digital Transformation in Public Services",
            "Priya Sharma", "priya.sharma@gov.in",
            "Dr. Anita Desai", "a.desai@gov.in",
            92, 70, true, 5, 5, "Aug 28, 2026"
        ));
    }

    private void seedLibrary() {
        if (libraryResourceRepository.count() > 0) return;

        libraryResourceRepository.save(new LibraryResource(
            "Recorded Masterclass: Principles of Digital Governance & AI",
            "Recorded Lecture", "Video (48 mins)", "Digital Transformation",
            "Sarah Williams", "2 days ago", "https://capacityconnect.gov.in/resources/video-lecture-dg-101.mp4",
            "Deep dive video covering citizen-centric architectures and API standards."
        ));

        libraryResourceRepository.save(new LibraryResource(
            "Presentation Slides: Administrative Ethics & Public Accountability",
            "Presentation", "PDF Deck (34 Slides)", "Leadership Fundamentals",
            "Sarah Williams", "3 days ago", "https://capacityconnect.gov.in/resources/ethics-presentation.pdf",
            "Executive presentation deck explaining conflict resolution and ethics."
        ));
    }

    private void seedAnnouncements() {
        if (announcementRepository.count() > 0) return;

        announcementRepository.save(new Announcement(
            "National Digital Capacity Building Initiative 2026 Live",
            "All central and state government department officers can now enroll in verified competency programs and receive accredited digital certificates.",
            "High", "August 28, 2026", "Administrator Office"
        ));

        announcementRepository.save(new Announcement(
            "New Executive Leadership Cohort Announced",
            "Registrations are now open for the Q4 Strategic Leadership & Public Policy cohort. Mentored by accredited institutional trainers.",
            "Medium", "August 26, 2026", "National Capacity Building Commission"
        ));
    }
}
