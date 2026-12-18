import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from 'next/image';
import { getBlogPosts } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Blog | Medical Fellowship Insights & Career Advice | MedFellow Academy",
  description: "Expert articles on medical fellowship programs, career advancement for doctors, specialty training tips, and the latest in medical education — from MedFellow Academy.",
  keywords: "medical fellowship blog, fellowship career advice, medical education articles, MedFellow Academy blog",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.medfellowacademy.com/blog" },
  openGraph: {
    title: "MedFellow Academy Blog",
    description: "Expert articles on medical fellowship programs and career advancement for doctors.",
    type: "website",
    url: "https://www.medfellowacademy.com/blog",
    images: [{ url: "https://www.medfellowacademy.com/og-image.png", width: 1200, height: 630, alt: "MedFellow Academy Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MedFellow Academy Blog",
    description: "Expert articles on medical fellowship programs and career advancement for doctors.",
  },
};

const staticPosts = [
  {
    slug: "first-trimester-screening-nt-scan-guide-uae",
    title: "NT Scan and First Trimester Screening: A Practical Guide for UAE Doctors",
    excerpt: "How to measure nuchal translucency correctly, interpret the combined test and counsel parents, written for OBG doctors and sonologists in the UAE.",
    category: "Clinical Skills",
    readTime: "4 min read",
    date: "18 Dec 2026",
    image: "/courses/fellowship-in-fetal-medicine.jpg"
  },
  {
    slug: "fetal-growth-restriction-doppler-guide",
    title: "Fetal Growth Restriction: Diagnosis, Doppler and Delivery Planning",
    excerpt: "How to define early and late fetal growth restriction, read umbilical, MCA and ductus venosus Doppler, and plan monitoring and delivery.",
    category: "Clinical Skills",
    readTime: "3 min read",
    date: "18 Dec 2026",
    image: "/courses/fellowship-in-fetal-medicine.jpg"
  },
  {
    slug: "nipt-uae-guide-for-doctors",
    title: "NIPT in the UAE: What Doctors Should Tell Their Patients",
    excerpt: "How NIPT works, what it can and cannot detect, failed results, and how UAE doctors should counsel women before and after cell-free DNA screening.",
    category: "Clinical Skills",
    readTime: "3 min read",
    date: "18 Dec 2026",
    image: "/courses/fellowship-in-fetal-medicine.jpg"
  },
  {
    slug: "anomaly-scan-checklist-20-week",
    title: "The 20 Week Anomaly Scan: A Step-by-Step Checklist for Doctors",
    excerpt: "A step-by-step 20 week anomaly scan checklist covering head, face, heart, abdomen, spine, limbs, placenta and liquor, for doctors and sonologists.",
    category: "Clinical Skills",
    readTime: "3 min read",
    date: "18 Dec 2026",
    image: "/courses/fellowship-in-fetal-medicine.jpg"
  },
  {
    slug: "fetal-medicine-jobs-dubai",
    title: "Fetal Medicine Jobs in Dubai: Where the Roles Are and How to Get One",
    excerpt: "Where fetal medicine doctors work in Dubai, the skills employers ask for and how to build a strong profile for fetal medicine and obstetric scanning roles.",
    category: "Career Planning",
    readTime: "3 min read",
    date: "18 Dec 2026",
    image: "/courses/fellowship-in-fetal-medicine.jpg"
  },
  {
    slug: "gestational-diabetes-management-guide-uae",
    title: "Gestational Diabetes in the UAE: A Practical Management Guide for Doctors",
    excerpt: "How UAE doctors screen, diagnose and manage gestational diabetes: OGTT criteria, glucose targets, treatment steps, delivery timing and postnatal follow-up.",
    category: "Clinical Skills",
    readTime: "6 min read",
    date: "17 Dec 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "preeclampsia-management-protocol-dubai",
    title: "Preeclampsia Management in Dubai: A Step-by-Step Protocol for Doctors",
    excerpt: "Preeclampsia management for doctors in Dubai: diagnosis, aspirin prevention, blood pressure control, magnesium sulphate, delivery timing and postnatal care.",
    category: "Clinical Skills",
    readTime: "5 min read",
    date: "17 Dec 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "dha-licence-requirements-obstetrician-gynaecologist",
    title: "DHA Licence Requirements for Obstetricians and Gynaecologists: A Clear Guide",
    excerpt: "How OBG doctors get a DHA licence in Dubai: PQR titles, Sheryan steps, DataFlow, the assessment, documents and where a high-risk pregnancy fellowship fits.",
    category: "Career Planning",
    readTime: "5 min read",
    date: "17 Dec 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "obstetrician-gynaecologist-jobs-dubai",
    title: "Obstetrician and Gynaecologist Jobs in Dubai: Skills That Get You Hired",
    excerpt: "What Dubai hospitals look for when hiring obstetricians and gynaecologists: licence titles, skills, high-risk pregnancy experience and how to stand out.",
    category: "Career Planning",
    readTime: "5 min read",
    date: "17 Dec 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "ivf-pregnancy-high-risk-management-dubai",
    title: "Managing IVF Pregnancies as High-Risk Pregnancies: A Guide for Dubai Doctors",
    excerpt: "Why IVF pregnancies carry extra risk and how Dubai OBG doctors can plan antenatal care: twins, preeclampsia, placental problems, scans and delivery.",
    category: "Clinical Skills",
    readTime: "5 min read",
    date: "17 Dec 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "cosmetic-gynecology-procedures-every-gynecologist-should-learn",
    title: "Cosmetic Gynecology Procedures Every Gynecologist Should Learn in 2026",
    excerpt: "A clinical guide to vaginal rejuvenation training, energy-based procedures, and aesthetic gynecology techniques.",
    category: "Clinical Skills",
    readTime: "9 min read",
    date: "29 Jun 2026",
    image: "/courses/cosmetic-gynecology.jpg"
  },
  {
    slug: "career-scope-after-fellowship-in-cosmetic-gynecology",
    title: "Career Scope After Fellowship in Cosmetic Gynecology: Skills, Opportunities & Future Growth",
    excerpt: "Career pathways, in-demand skills, and future growth potential after completing a cosmetic gynecology fellowship.",
    category: "Career Planning",
    readTime: "7 min read",
    date: "29 Jun 2026",
    image: "/courses/cosmetic-gynecology.jpg"
  },
  {
    slug: "arthroscopy-vs-arthroplasty-fellowship",
    title: "Arthroscopy vs Arthroplasty Fellowship: Which Specialization Should Orthopedic Surgeons Choose?",
    excerpt: "A comparison guide to help orthopedic surgeons choose between an arthroscopy fellowship and an arthroplasty fellowship course.",
    category: "Career Planning",
    readTime: "8 min read",
    date: "29 Jun 2026",
    image: "/courses/arthroscopy-arthroplasty.jpg"
  },
  {
    slug: "career-scope-after-fellowship-in-arthroscopy-and-arthroplasty",
    title: "Career Scope After Fellowship in Arthroscopy and Arthroplasty: Jobs, Skills & Future Opportunities",
    excerpt: "Career opportunities, in-demand skills, and future growth potential after completing a fellowship in arthroscopy and arthroplasty.",
    category: "Career Planning",
    readTime: "7 min read",
    date: "29 Jun 2026",
    image: "/courses/arthroscopy-arthroplasty.jpg"
  },
  {
    slug: "arthroplasty-fellowship-eligibility-syllabus-duration-admission",
    title: "Arthroplasty Fellowship Eligibility, Syllabus, Duration & Admission Guide 2026",
    excerpt: "Eligibility, curriculum, admission process, and required documents for the Fellowship in Arthroscopy and Arthroplasty.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "29 Jun 2026",
    image: "/courses/arthroscopy-arthroplasty.jpg"
  },
  {
    slug: "how-to-choose-the-fellowship-course-in-fetal-medicine",
    title: "How to Choose the Best Fellowship Course in Fetal Medicine: A Doctor's Guide",
    excerpt: "Learn how to choose the best Fellowship Course in Fetal Medicine by comparing curriculum, faculty, flexibility, and career opportunities.",
    category: "Fellowship Guides",
    readTime: "6 min read",
    date: "14 Jul 2026",
    image: "/courses/fetal-medicine.jpg"
  },
  {
    slug: "fetal-medicine-fellowship-curriculum-and-clinical-training",
    title: "Fellowship Course Curriculum and Clinical Training in Fetal Medicine",
    excerpt: "Explore the curriculum and clinical training offered in a Fellowship Course in Fetal Medicine, including case-based learning and faculty mentorship.",
    category: "Clinical Skills",
    readTime: "6 min read",
    date: "17 Jul 2026",
    image: "/courses/fetal-medicine.jpg"
  },
  {
    slug: "career-opportunities-after-fellowship-in-fetal-medicine",
    title: "Career Opportunities After Fellowship in Fetal Medicine",
    excerpt: "Discover the career pathways available after a Fellowship in Fetal Medicine, from hospital-based maternal-fetal care to academic and research roles.",
    category: "Career Planning",
    readTime: "7 min read",
    date: "15 Jul 2026",
    image: "/courses/fetal-medicine.jpg"
  },
  {
    slug: "fetal-medicine-vs-maternal-fetal-medicine-differences",
    title: "Fetal Medicine vs Maternal Fetal Medicine: What's the Difference?",
    excerpt: "Learn the key differences in scope, training, patient care, and career pathways between Fetal Medicine and Maternal Fetal Medicine.",
    category: "Clinical Insights",
    readTime: "8 min read",
    date: "15 Jul 2026",
    image: "/courses/fetal-medicine.jpg"
  },
  {
    slug: "how-to-choose-a-high-risk-pregnancy-fellowship",
    title: "How to Choose a High-Risk Pregnancy Fellowship",
    excerpt: "Learn how to choose the right High-Risk Pregnancy Fellowship by comparing curriculum, faculty, learning methodology, flexibility, and career goals.",
    category: "Fellowship Guides",
    readTime: "7 min read",
    date: "27 Jul 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-medical-fellowship",
    title: "Questions to Ask Before Joining a Medical Fellowship: A Complete Checklist for Doctors",
    excerpt: "Discover the most important questions every doctor should ask about curriculum, faculty, certification, clinical training, fees, and career outcomes before enrolling.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "27 Jul 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "online-vs-offline-high-risk-pregnancy-fellowship",
    title: "Online vs Offline High-Risk Pregnancy Fellowship: Which One Is Better for Doctors?",
    excerpt: "Compare Online vs Offline High-Risk Pregnancy Fellowship programs based on curriculum, clinical learning, flexibility, faculty interaction, and career benefits.",
    category: "Fellowship Guides",
    readTime: "8 min read",
    date: "27 Jul 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "is-high-risk-pregnancy-fellowship-worth-it",
    title: "Is a High-Risk Pregnancy Fellowship Worth It? Benefits, Career Scope & Clinical Value",
    excerpt: "Discover the clinical benefits, career opportunities, and skill development a High-Risk Pregnancy Fellowship offers Obstetricians & Gynecologists.",
    category: "Career Planning",
    readTime: "8 min read",
    date: "27 Jul 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "high-risk-pregnancy-fellowship-after-md-obg",
    title: "High-Risk Pregnancy Fellowship After MD OBG: Why It Matters for Your Career",
    excerpt: "Explore why pursuing a High-Risk Pregnancy Fellowship after MD OBG can strengthen clinical expertise, improve maternal care, and expand career opportunities.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "27 Jul 2026",
    image: "/courses/high-risk-pregnancy.jpg"
  },
  {
    slug: "how-to-choose-interventional-cardiology-fellowship",
    title: "How to Choose an Interventional Cardiology Fellowship",
    excerpt: "Compare eligibility, curriculum, faculty, clinical exposure, flexibility, fees, and career support before choosing an Interventional Cardiology Fellowship.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "15 Aug 2026",
    image: "/courses/interventional-cardiology.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-interventional-cardiology-fellowship",
    title: "Questions to Ask Before Joining an Interventional Cardiology Fellowship",
    excerpt: "A pre-enrollment checklist covering eligibility, curriculum, clinical exposure, faculty, fees, certification, and career support.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "15 Aug 2026",
    image: "/courses/interventional-cardiology.jpg"
  },
  {
    slug: "online-vs-offline-interventional-cardiology-fellowship",
    title: "Online vs Offline Interventional Cardiology Fellowship",
    excerpt: "Compare curriculum, clinical exposure, flexibility, faculty support, cost, and career value between online and offline learning formats.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "15 Aug 2026",
    image: "/courses/interventional-cardiology.jpg"
  },
  {
    slug: "is-interventional-cardiology-fellowship-worth-it",
    title: "Is an Interventional Cardiology Fellowship Worth It?",
    excerpt: "Explore the benefits, skills, career opportunities, clinical exposure, costs, eligibility, and limitations before deciding.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "15 Aug 2026",
    image: "/courses/interventional-cardiology.jpg"
  },
  {
    slug: "skills-you-learn-interventional-cardiology-fellowship",
    title: "Skills You Learn During an Interventional Cardiology Fellowship",
    excerpt: "From coronary angiography and PCI principles to imaging, physiology, complication management, patient assessment, and case-based reasoning.",
    category: "Clinical Skills",
    readTime: "11 min read",
    date: "15 Aug 2026",
    image: "/courses/interventional-cardiology.jpg"
  },
  {
    slug: "how-to-choose-reproductive-medicine-fellowship",
    title: "How to Choose a Reproductive Medicine Fellowship",
    excerpt: "Compare curriculum, clinical exposure, faculty, practical training, learning format, eligibility, certification, and fees before choosing a fellowship.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "15 Aug 2026",
    image: "/courses/reproductive-medicine.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-reproductive-medicine-fellowship",
    title: "Questions to Ask Before Joining a Reproductive Medicine Fellowship",
    excerpt: "A pre-enrollment checklist covering curriculum, clinical exposure, faculty, IVF and embryology training, fees, certification, and career support.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "15 Aug 2026",
    image: "/courses/reproductive-medicine.jpg"
  },
  {
    slug: "online-vs-offline-reproductive-medicine-fellowship",
    title: "Online vs Offline Reproductive Medicine Fellowship",
    excerpt: "Compare clinical exposure, flexibility, curriculum, practical training, fees, and certification between online and offline formats.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "15 Aug 2026",
    image: "/courses/reproductive-medicine.jpg"
  },
  {
    slug: "career-opportunities-after-reproductive-medicine-fellowship",
    title: "Career Opportunities After a Reproductive Medicine Fellowship",
    excerpt: "Potential career pathways across fertility clinics, IVF centres, hospitals, private practice, academic medicine, and research.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "15 Aug 2026",
    image: "/courses/reproductive-medicine.jpg"
  },
  {
    slug: "reproductive-medicine-fellowship-curriculum",
    title: "Reproductive Medicine Fellowship Curriculum: What Will You Learn?",
    excerpt: "The major subjects covered in reproductive medicine fellowship training — from reproductive physiology to ART, embryology, fertility preservation, genetics, and evidence-based practice.",
    category: "Clinical Skills",
    readTime: "12 min read",
    date: "15 Aug 2026",
    image: "/courses/reproductive-medicine.jpg"
  },
  {
    slug: "how-to-choose-a-neurosurgery-fellowship",
    title: "How to Choose a Neurosurgery Fellowship",
    excerpt: "Compare curriculum, faculty, clinical exposure, fees, certification, learning format and career relevance — plus whether a neurosurgery fellowship is worth it.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "24 Aug 2026",
    image: "/courses/neurosurgery.jpg"
  },
  {
    slug: "online-vs-offline-neurosurgery-fellowship",
    title: "Online vs Offline Neurosurgery Fellowship",
    excerpt: "Compare curriculum, clinical exposure, hands-on training, flexibility, cost and career goals between online and offline neurosurgery fellowships.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "25 Aug 2026",
    image: "/courses/neurosurgery.jpg"
  },
  {
    slug: "career-opportunities-after-a-neurosurgery-fellowship",
    title: "Career Opportunities After a Neurosurgery Fellowship",
    excerpt: "Potential career pathways across subspecialty practice, hospitals, academic medicine, research, teaching and further training.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "25 Aug 2026",
    image: "/courses/neurosurgery.jpg"
  },
  {
    slug: "skills-you-learn-during-a-neurosurgery-fellowship",
    title: "Skills You Learn During a Neurosurgery Fellowship",
    excerpt: "From clinical decision-making and neuroimaging to surgical planning, neurotrauma, perioperative care, research and multidisciplinary teamwork.",
    category: "Clinical Skills",
    readTime: "11 min read",
    date: "26 Aug 2026",
    image: "/courses/neurosurgery.jpg"
  },
  {
    slug: "neurosurgery-fellowship-curriculum",
    title: "Neurosurgery Fellowship Curriculum: What Will You Learn?",
    excerpt: "The major subjects covered in neurosurgery fellowship training — neuroanatomy, neuroimaging, neurotrauma, spine, cerebrovascular, neuro-oncology, perioperative care and research.",
    category: "Clinical Skills",
    readTime: "12 min read",
    date: "26 Aug 2026",
    image: "/courses/neurosurgery.jpg"
  },
  {
    slug: "how-to-choose-a-cardiothoracic-surgery-fellowship",
    title: "How to Choose a Cardiothoracic Surgery Fellowship",
    excerpt: "Compare curriculum, clinical exposure, faculty, eligibility, fees, format, and career opportunities before enrolling in a cardiothoracic surgery fellowship.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "03 Sep 2026",
    image: "/courses/cardiothoracic.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-cardiothoracic-surgery-fellowship",
    title: "Questions to Ask Before Joining a Cardiothoracic Surgery Fellowship",
    excerpt: "A checklist covering eligibility, curriculum, faculty, clinical exposure, assessments, certification, fees, and career relevance before you enrol.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "03 Sep 2026",
    image: "/courses/cardiothoracic.jpg"
  },
  {
    slug: "online-vs-offline-cardiothoracic-surgery-fellowship",
    title: "Online vs Offline Cardiothoracic Surgery Fellowship",
    excerpt: "Compare curriculum, clinical exposure, hands-on training, flexibility, fees and career fit between online, offline, and hybrid formats.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "03 Sep 2026",
    image: "/courses/cardiothoracic.jpg"
  },
  {
    slug: "is-a-cardiothoracic-surgery-fellowship-worth-it",
    title: "Is a Cardiothoracic Surgery Fellowship Worth It?",
    excerpt: "Whether a cardiothoracic surgery fellowship is worth it based on skills, clinical exposure, career goals, cost, flexibility and training value.",
    category: "Career Planning",
    readTime: "12 min read",
    date: "03 Sep 2026",
    image: "/courses/cardiothoracic.jpg"
  },
  {
    slug: "career-opportunities-after-a-cardiothoracic-surgery-fellowship",
    title: "Career Opportunities After a Cardiothoracic Surgery Fellowship",
    excerpt: "Realistic career pathways across hospital-based teams, academic medicine, research, teaching, and further advanced surgical training.",
    category: "Career Planning",
    readTime: "11 min read",
    date: "03 Sep 2026",
    image: "/courses/cardiothoracic.jpg"
  },
  {
    slug: "skills-you-learn-during-a-cardiothoracic-surgery-fellowship",
    title: "Skills You Learn During a Cardiothoracic Surgery Fellowship",
    excerpt: "From clinical assessment and diagnostic interpretation to surgical planning, perioperative and critical care, research, and case-based learning.",
    category: "Clinical Skills",
    readTime: "12 min read",
    date: "03 Sep 2026",
    image: "/courses/cardiothoracic.jpg"
  },
  {
    slug: "how-to-choose-a-dermatology-fellowship",
    title: "How to Choose a Dermatology Fellowship Course",
    excerpt: "Compare curriculum, clinical exposure, faculty, learning format, fees, certification and career goals before enrolling in a dermatology fellowship.",
    category: "Fellowship Guides",
    readTime: "12 min read",
    date: "03 Sep 2026",
    image: "/courses/dermatology.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-dermatology-fellowship",
    title: "Questions to Ask Before Joining a Dermatology Fellowship",
    excerpt: "What to ask about eligibility, curriculum, clinical exposure, procedures, faculty, assessment, certification, and fees before enrolling.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "03 Sep 2026",
    image: "/courses/dermatology.jpg"
  },
  {
    slug: "online-vs-offline-dermatology-fellowship",
    title: "Online vs Offline Dermatology Fellowship",
    excerpt: "Compare online, offline and hybrid dermatology fellowships for flexibility, clinical exposure, case learning, hands-on procedures and cost.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "03 Sep 2026",
    image: "/courses/dermatology.jpg"
  },
  {
    slug: "skills-you-learn-during-a-dermatology-fellowship",
    title: "Skills You Learn During a Dermatology Fellowship",
    excerpt: "From skin examination and dermoscopy to diagnosis, inflammatory and infectious dermatology, lasers, aesthetics, and patient management.",
    category: "Clinical Skills",
    readTime: "13 min read",
    date: "03 Sep 2026",
    image: "/courses/dermatology.jpg"
  },
  {
    slug: "is-a-dermatology-fellowship-worth-it",
    title: "Is a Dermatology Fellowship Worth It?",
    excerpt: "Whether a dermatology fellowship is worth it based on skills, clinical exposure, career goals, cost, flexibility and training value.",
    category: "Career Planning",
    readTime: "12 min read",
    date: "03 Sep 2026",
    image: "/courses/dermatology.jpg"
  },
  {
    slug: "how-to-choose-a-urology-fellowship",
    title: "How to Choose a Urology Fellowship",
    excerpt: "Compare curriculum, faculty, learning format, case-based teaching, eligibility and career support before enrolling in a urology fellowship.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/urology.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-urology-fellowship",
    title: "Questions to Ask Before Joining a Urology Fellowship",
    excerpt: "The key questions to ask before enrolling in a urology fellowship — curriculum, faculty, flexibility, eligibility, support and career value.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/urology.jpg"
  },
  {
    slug: "online-vs-offline-urology-fellowship",
    title: "Online vs Offline Urology Fellowship",
    excerpt: "Compare online, offline and hybrid urology fellowship formats — structure, faculty interaction, clinical exposure and flexibility.",
    category: "Fellowship Guides",
    readTime: "8 min read",
    date: "10 Sep 2026",
    image: "/courses/urology.jpg"
  },
  {
    slug: "career-opportunities-after-a-urology-fellowship",
    title: "Career Opportunities After a Urology Fellowship",
    excerpt: "Consultant roles, endourology and uro-oncology teams, academics, research and specialty urology practice after fellowship training.",
    category: "Career Planning",
    readTime: "8 min read",
    date: "10 Sep 2026",
    image: "/courses/urology.jpg"
  },
  {
    slug: "who-can-apply-for-a-urology-fellowship-eligibility-guide",
    title: "Who Can Apply for a Urology Fellowship? A Complete Eligibility Guide",
    excerpt: "Typical qualifications, who benefits most, required documents and what to check before applying for a urology fellowship.",
    category: "Fellowship Guides",
    readTime: "8 min read",
    date: "10 Sep 2026",
    image: "/courses/urology.jpg"
  },
  {
    slug: "skills-you-will-learn-during-a-urology-fellowship",
    title: "Skills You Will Learn During a Urology Fellowship",
    excerpt: "Assessment, diagnostics, endourology, uro-oncology, counselling and case-based reasoning developed in a urology fellowship.",
    category: "Clinical Skills",
    readTime: "10 min read",
    date: "10 Sep 2026",
    image: "/courses/urology.jpg"
  },
  {
    slug: "how-to-choose-an-oral-implantology-laser-dentistry-fellowship",
    title: "How to Choose an Oral Implantology & Laser Dentistry Fellowship",
    excerpt: "How to evaluate an oral implantology and laser dentistry fellowship — eligibility, curriculum, faculty, format, certification and career fit.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/oral-implantology.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-an-oral-implantology-laser-dentistry-fellowship",
    title: "Questions to Ask Before Joining an Oral Implantology & Laser Dentistry Fellowship",
    excerpt: "Eight questions every dentist should ask about eligibility, curriculum, faculty, flexibility, certification and support.",
    category: "Fellowship Guides",
    readTime: "8 min read",
    date: "10 Sep 2026",
    image: "/courses/oral-implantology.jpg"
  },
  {
    slug: "online-vs-offline-oral-implantology-laser-dentistry-fellowship",
    title: "Online vs Offline Oral Implantology Fellowship",
    excerpt: "Compare online vs offline oral implantology and laser dentistry fellowships — curriculum, flexibility, clinical exposure, cost and career value.",
    category: "Fellowship Guides",
    readTime: "8 min read",
    date: "10 Sep 2026",
    image: "/courses/oral-implantology.jpg"
  },
  {
    slug: "is-an-oral-implantology-laser-dentistry-fellowship-worth-it",
    title: "Is an Oral Implantology & Laser Dentistry Fellowship Worth It?",
    excerpt: "The benefits, the skills you build, career impact, fellowship vs workshops, and who benefits most.",
    category: "Career Planning",
    readTime: "10 min read",
    date: "10 Sep 2026",
    image: "/courses/oral-implantology.jpg"
  },
  {
    slug: "career-opportunities-after-an-oral-implantology-laser-dentistry-fellowship",
    title: "Career Opportunities After an Oral Implantology & Laser Dentistry Fellowship",
    excerpt: "Private practice, implant-focused clinics, multispecialty and hospital dentistry, academics and research after fellowship training.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/oral-implantology.jpg"
  },
  {
    slug: "how-to-choose-a-maxillofacial-oral-surgery-fellowship-course",
    title: "How to Choose a Maxillofacial & Oral Surgery Fellowship",
    excerpt: "Define career goals, review the curriculum, evaluate faculty, check the learning format, case-based teaching and certification.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/maxillofacial.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-maxillofacial-oral-surgery-fellowship",
    title: "Questions to Ask Before Joining a Maxillofacial & Oral Surgery Fellowship",
    excerpt: "Curriculum, faculty, flexibility, clinical exposure, certification, cost and career value — what to ask before you enrol.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/maxillofacial.jpg"
  },
  {
    slug: "online-vs-offline-maxillofacial-oral-surgery-fellowship-course",
    title: "Online vs Offline Maxillofacial & Oral Surgery Fellowship",
    excerpt: "Compare online, offline and hybrid maxillofacial and oral surgery fellowship formats for working specialists.",
    category: "Fellowship Guides",
    readTime: "8 min read",
    date: "10 Sep 2026",
    image: "/courses/maxillofacial.jpg"
  },
  {
    slug: "is-maxillofacial-oral-surgery-fellowship-worth-it",
    title: "Is a Maxillofacial & Oral Surgery Fellowship Worth It?",
    excerpt: "The benefits, how it improves clinical practice, career impact, fellowship vs workshops, and when to wait.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/maxillofacial.jpg"
  },
  {
    slug: "maxillofacial-oral-surgery-fellowship-after-md-obg",
    title: "Can BDS Doctors Pursue a Fellowship in Maxillofacial & Oral Surgery?",
    excerpt: "The standard BDS to MDS pathway, where a fellowship fits, and what to check before applying.",
    category: "Fellowship Guides",
    readTime: "7 min read",
    date: "10 Sep 2026",
    image: "/courses/maxillofacial.jpg"
  },
  {
    slug: "how-to-choose-a-head-neck-oncology-fellowship",
    title: "How to Choose a Head & Neck Oncology Fellowship",
    excerpt: "A framework for comparing curriculum depth, faculty, clinical and surgical exposure, tumor boards, reconstruction, format, eligibility and fees.",
    category: "Fellowship Guides",
    readTime: "11 min read",
    date: "10 Sep 2026",
    image: "/courses/head-neck-oncology.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-head-neck-oncology-fellowship",
    title: "Questions to Ask Before Joining a Head & Neck Oncology Fellowship",
    excerpt: "Eligibility, curriculum, clinical and surgical exposure, tumor boards, reconstruction, assessment, certification, fees and red flags.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "10 Sep 2026",
    image: "/courses/head-neck-oncology.jpg"
  },
  {
    slug: "online-vs-offline-head-neck-oncology-fellowship",
    title: "Online vs Offline Head & Neck Oncology Fellowship",
    excerpt: "Academic learning, case discussions, tumor board and hospital exposure, surgical observation, and the exposure-vs-competency distinction.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/head-neck-oncology.jpg"
  },
  {
    slug: "skills-you-learn-during-a-head-neck-oncology-fellowship",
    title: "Skills You Learn During a Head & Neck Oncology Fellowship",
    excerpt: "Clinical assessment, staging, surgical reasoning, reconstruction awareness, multidisciplinary care, research and communication.",
    category: "Clinical Skills",
    readTime: "10 min read",
    date: "10 Sep 2026",
    image: "/courses/head-neck-oncology.jpg"
  },
  {
    slug: "career-opportunities-after-a-head-neck-oncology-fellowship",
    title: "Career Opportunities After a Head & Neck Oncology Fellowship",
    excerpt: "Surgical oncology teams, multidisciplinary cancer care, reconstructive and functional care, academic medicine, research and further training.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "10 Sep 2026",
    image: "/courses/head-neck-oncology.jpg"
  },
  {
    slug: "how-to-choose-a-spine-surgery-fellowship",
    title: "How to Choose a Spine Surgery Fellowship",
    excerpt: "Career goals, curriculum coverage, faculty, clinical exposure, learning format, eligibility, assessment and certification.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/spine-surgery.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-spine-surgery-fellowship",
    title: "Questions to Ask Before Joining a Spine Surgery Fellowship",
    excerpt: "Goals, eligibility, curriculum, faculty, clinical and surgical exposure, format, assessment and certification.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/spine-surgery.jpg"
  },
  {
    slug: "online-vs-offline-spine-surgery-fellowship",
    title: "Online vs Offline Spine Surgery Fellowship",
    excerpt: "Flexibility, hospital exposure, case discussions, surgical observation, and the exposure-vs-competency distinction.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "11 Sep 2026",
    image: "/courses/spine-surgery.jpg"
  },
  {
    slug: "is-a-spine-surgery-fellowship-worth-it",
    title: "Is a Spine Surgery Fellowship Worth It?",
    excerpt: "Benefits, skills, career impact, full-time vs flexible learning, and what to compare before enrolling.",
    category: "Career Planning",
    readTime: "9 min read",
    date: "11 Sep 2026",
    image: "/courses/spine-surgery.jpg"
  },
  {
    slug: "skills-you-learn-during-a-spine-surgery-fellowship",
    title: "Skills You Learn During a Spine Surgery Fellowship",
    excerpt: "Assessment, imaging interpretation, surgical planning, degenerative and trauma management, deformity, minimally invasive concepts, and postoperative care.",
    category: "Clinical Skills",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/spine-surgery.jpg"
  },
  {
    slug: "how-to-choose-a-general-surgery-fellowship",
    title: "How to Choose a General Surgery Fellowship",
    excerpt: "Career goals, curriculum breadth, faculty, clinical exposure, duration, fees and certification.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/general-surgery.jpg"
  },
  {
    slug: "questions-to-ask-before-joining-a-general-surgery-fellowship",
    title: "Questions to Ask Before Joining a General Surgery Fellowship",
    excerpt: "Eligibility, curriculum, faculty, clinical exposure, schedule, assessment, certification and cost.",
    category: "Fellowship Guides",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/general-surgery.jpg"
  },
  {
    slug: "online-vs-offline-general-surgery-fellowship",
    title: "Online vs Offline General Surgery Fellowship",
    excerpt: "Flexibility, hospital exposure, case discussions, practical learning, and what to check before choosing.",
    category: "Fellowship Guides",
    readTime: "9 min read",
    date: "11 Sep 2026",
    image: "/courses/general-surgery.jpg"
  },
  {
    slug: "is-a-general-surgery-fellowship-worth-it",
    title: "Is a General Surgery Fellowship Worth It?",
    excerpt: "Benefits, skills, the exposure-vs-competency distinction, career impact, and what to compare before enrolling.",
    category: "Career Planning",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/general-surgery.jpg"
  },
  {
    slug: "skills-you-learn-during-a-general-surgery-fellowship",
    title: "Skills You Learn During a General Surgery Fellowship",
    excerpt: "Clinical assessment, emergency management, laparoscopic and hernia skills, perioperative care, critical care, and procedural skills.",
    category: "Clinical Skills",
    readTime: "10 min read",
    date: "11 Sep 2026",
    image: "/courses/general-surgery.jpg"
  },
];

export default async function Blog() {
  const cmsPosts = await getBlogPosts(true).catch(() => []);
  const posts = [
    ...staticPosts,
    ...cmsPosts.map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      category: p.category || "Fellowship Guides",
      readTime: p.read_time || "",
      date: new Date(p.published_at || p.created_at).toLocaleDateString("en-GB", {
        day: "2-digit", month: "short", year: "numeric",
      }),
      image: p.cover_image || "/og-image.png",
    })),
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const categories = Array.from(
    posts.reduce((map, post) => map.set(post.category, (map.get(post.category) ?? 0) + 1), new Map<string, number>())
  ).map(([name, count]) => ({ name, count }));

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-[#15401E] text-white py-16">
        <div className="container-custom">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur rounded-full mb-4">
            <span className="text-sm font-semibold">📰 KNOWLEDGE HUB</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Medical Fellowship Blog</h1>
          <p className="text-xl opacity-90 max-w-3xl">
            Data-driven insights on fellowship training, career growth, and medical specialization. Everything you need to make informed decisions.
          </p>
        </div>
      </section>

      {/* Articles + Sidebar */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-heading font-bold text-primary mb-8">Latest Articles</h2>

              <div className="space-y-6">
                {posts.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
                    <div className="card overflow-hidden hover:shadow-lg transition-all">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative w-full h-48 sm:w-40 sm:h-40 shrink-0 overflow-hidden">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-4 sm:pl-0 flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">
                              {post.category}
                            </span>
                          </div>
                          <h3 className="text-xl font-heading font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-text-secondary mb-3 text-sm">{post.excerpt}</p>
                          <div className="flex items-center gap-4 text-xs text-text-secondary">
                            <span>📅 {post.date}</span>
                            <span>⏱️ {post.readTime}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* Categories */}
              <div className="card p-6">
                <h3 className="text-lg font-heading font-bold text-primary mb-4">Browse by Category</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <div key={category.name} className="w-full flex items-center justify-between px-4 py-2 rounded-lg">
                      <span className="text-sm text-text-secondary">{category.name}</span>
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">
                        {category.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="bg-linear-to-br from-secondary to-primary text-white rounded-lg p-8 md:p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Ready to Take the Next Step?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Stop reading, start doing. Apply for our fellowship courses and transform your career.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/apply" className="px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all text-lg">
                Apply Now
              </Link>
              <Link href="/fellowship-matcher" className="px-8 py-4 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition-all text-lg">
                Find Your Fellowship
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
