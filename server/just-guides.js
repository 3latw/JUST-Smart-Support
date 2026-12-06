const services = 'https://services.just.edu.jo';
const website = 'https://www.just.edu.jo/ar';
const affairs = `${website}/Deanships/DeanshipofStudentsAffairs`;

// Public JUST guides. Keep excerpts in our own words and leave changing dates on the university site.
const references = {
 schedule: ['الجدول الدراسي', 'Course schedule', `${services}/courseschedule/Default.aspx`,
  'صفحة الجدول الدراسي لعرض الشعب المطروحة. دليل التسجيل يوضح أن البحث يكون حسب الكلية والقسم ويمكن تصفية حالة الشعبة.'],
 registration: ['تسجيل المساقات', 'Course registration', `${services}/sturegistration`,
  'بوابة تسجيل المساقات تعرض المواد المسجلة للطالب وأوقاتها بعد تسجيل الدخول.'],
 registrationGuide: ['دليل التسجيل والسحب والإضافة', 'Course registration guide', `${services}/sturegistration/download/CoursesRegistration.pdf`,
  'موعد الطالب المخصص للتسجيل يظهر في خدمات الطالب. يمكن مراجعة الخطة الاسترشادية لرقم سطر المساق، والاطلاع على الشعب المطروحة قبل اختيار الشعبة.'],
 calendar: ['التقويم الجامعي', 'Academic calendar', `${website}/calendar/Pages/default.aspx`,
  'التقويم الجامعي مرجع للمواعيد العامة. الموعد المخصص للطالب لتسجيل المساقات يُراجع في خدمات الطالب.'],
 portal: ['خدمات الطالب', 'Student Services', `${services}/stuservices`,
  'تدخل على خدمات الطالب بالرقم الجامعي. تجد بيانات البريد الجامعي ضمن معلومات الطالب، ويمكن مراجعة خدمات التسجيل والخطة الأكاديمية.'],
 learning: ['التعليم الإلكتروني', 'E-learning', 'https://elearn.just.edu.jo',
  'يختار الطالب الفصل المطلوب من صفحة التعليم الإلكتروني.'],
 learningGuide: ['دليل الدخول للتعليم الإلكتروني', 'E-learning sign-in guide', 'https://elearn.just.edu.jo/help/elearning.pdf',
  'اختر منصة الفصل، ثم Log in ثم Microsoft وسجّل باستخدام البريد الجامعي. تظهر المساقات في My courses بعد الدخول.'],
 it: ['المساعدة التقنية للجامعة', 'University IT help', `${website}/Centers/cic/Pages/Help.aspx`,
  'صفحة مركز الحاسوب والمعلومات تعرض قنوات طلب المساعدة التقنية.'],
 payment: ['بوابة الدفع الإلكتروني', 'Payment portal', `${services}/epayportal/`,
  'بوابة الجامعة للاستعلام عن حركات الدفع الإلكتروني.'],
 aid: ['القروض والمنح', 'Loans and scholarships', `${affairs}/Pages/Scholarships.aspx`,
  'صفحة عمادة شؤون الطلبة تعرّف بالمنح والقروض والمساعدات الطلابية. راجع إعلان البرنامج المعني للشروط والفترة.'],
 studentGuide: ['دليل الطالب', 'Student guide', `${affairs}/Pages/student-guide.aspx`,
  'دليل العمادة يغطي الأنشطة والأندية والمساعدات المالية والخدمات الصحية.'],
 contacts: ['التواصل مع شؤون الطلبة', 'Student Affairs contacts', `${affairs}/Pages/Contacts.aspx`,
  'تضم صفحة التواصل جهات عمادة شؤون الطلبة ومنها دائرة إسكان الطالبات.'],
 id: ['الهوية الجامعية الذكية', 'Smart student ID', `${affairs}/Pages/idcards.aspx`,
  'صفحة العمادة تشرح إجراءات الهوية الجامعية ومتابعة اعتماد الصورة عبر البريد الجامعي.'],
 library: ['الأسئلة المتكررة للمكتبة', 'Library FAQ', `${website}/library/Pages/faq.aspx`,
  'تشرح مكتبة الجامعة البحث عن كتاب وخيارات الإعارة والحجز. يمكن طلب حجز كتاب معار من كاونتر الإعارة.'],
 counseling: ['مكتب الإرشاد الجامعي', 'University Counseling Office', `${affairs}/Departments/CounselingOffice/Pages/default.aspx`,
  'يدعم المكتب الطلبة في الأمور النفسية والأكاديمية والاجتماعية وخدمات الطلبة ذوي الإعاقة.'],
 students: ['صفحة الطلبة', 'Students page', `${website}/Students/Pages/default.aspx`, 'دليل روابط الخدمات الإلكترونية والتقويم والحياة الطلابية.'],
 admission: ['بوابة طلبات الالتحاق', 'Admissions portal', `${services}/applic/login.aspx`, 'بوابة تقديم طلب التحاق بكالوريوس واستعادة حساب التقديم ومراجعة إعلانات البرامج.'],
 admissionFaq: ['الأسئلة المتكررة للقبول والتسجيل', 'Admissions and registration FAQ', `${services}/applic/FAQ.aspx`, 'تتناول الأسئلة القبول وتحويل التخصص واحتساب المساقات وخدمات التسجيل.'],
 unified: ['استكمال القبول الموحد', 'Unified admission', `${services}/unifiedadmission/`, 'صفحة الاستعلام للمرشحين عبر القبول الموحد وفيها دليل الاستكمال.'],
 registrationUnit: ['وحدة القبول والتسجيل', 'Admission and Registration', `${website}/Admission/Pages/contacts.aspx`, 'دليل الشعب المختصة في وحدة القبول والتسجيل.'],
 major: ['إجراءات استكمال تغيير التخصص', 'Change-of-major procedure', 'https://www.just.edu.jo/NewsCenter/Lists/EventsAnnouncements/DisplayItem.aspx?ID=867', 'إعلان يبيّن خطوات استكمال التحويل. راجع إعلان الفصل الحالي للشروط والمواعيد.'],
 equivalence: ['معادلة المساقات', 'Course equivalence', 'https://www.just.edu.jo/Admission/undergraduate/Pages/CORSEEQUIVARA.aspx', 'إجراءات معادلة المساقات للطلبة الذين درسوا في مؤسسة تعليمية أخرى.'],
 newStudent: ['دليل المستجدين', 'New student guide', `${services}/stuservices/download/UnifiedAdmission_CourseSchedule.pdf`, 'دليل الجامعة لاستكمال إجراءات المستجدين ومراجعة مساقاتهم في خدمات الطالب.'],
 exams: ['امتحانات المساق', 'Course exams', `${services}/examsschedule/CourseExams.aspx`, 'استعلم عن امتحانات المساق من الجدول الرسمي.'],
 regulations: ['تعليمات خاصة بالطلبة', 'Student regulations', `${affairs}/Pages/Student-Regulations.aspx`, 'فهرس التعليمات الطلابية ويشمل إصدار الأعذار الطبية واعتمادها.'],
 international: ['أسئلة الطلبة الدوليين', 'International student FAQ', `${website}/iso/pages/FAQ.aspx`, 'تغطي الأسئلة الإقامة والسكن والتنقل وبعض خدمات الطلبة الدوليين.'],
 itServices: ['خدمات مركز الحاسوب', 'University IT services', `${website}/Centers/cic/Pages/Services.aspx`, 'تغطي حسابات الطلبة والبريد والمصادقة الثنائية والشبكة.'],
 wifi: ['الشبكات اللاسلكية للطلبة', 'Student wireless network', `${website}/Centers/cic/Pages/category-services.aspx?CID=2&aud=students`, 'مرجع مركز الحاسوب لإعداد الشبكة اللاسلكية.'],
 clinic: ['إجراءات المركز الصحي', 'Health Center procedures', `${website}/Centers/HealthCenter/Pages/Treatment-procedures.aspx`, 'صفحة إجراءات المراجعة وحجز مواعيد الاختصاص والوثائق المطلوبة.'],
 libraryHome: ['مكتبة المئوية', 'Centennial Library', 'https://www.just.edu.jo/library/Pages/default.aspx', 'صفحة المكتبة تشمل الفهرس والتجديد والإعارة والغرامات والمفقودات والمصادر الإلكترونية.'],
 complaints: ['منصة الشكاوى والاقتراحات', 'Complaints and suggestions', `${services}/complaintsandsuggestions/default.aspx`, 'بوابة الجامعة لتقديم الشكاوى أو الاقتراحات والاستعلام عن طلب قائم.'],
 military: ['مكتب خدمة العلم', 'National service office', `${website}/Units_and_offices/Offices/NationalMilitaryServicesOffice/Pages/default.aspx`, 'تعرّف بمهام المكتب للطلبة. راجع المكتب لحالتك والوثائق المطلوبة حاليًا.'],
 careers: ['برنامج تشغيل الطلبة', 'Student employment program', `${affairs}/Pages/CareerServices.aspx`, 'تعرض العمادة معلومات عن تشغيل الطلبة داخل الجامعة.']
};

const byTopic = {
 payments:['payment','portal'], aid:['aid','studentGuide'], housing:['contacts','portal'],
 activities:['studentGuide','contacts'], campus:['studentGuide','contacts'], id:['id','contacts'],
 library:['library'], records:['portal'], holds:['registrationGuide','registration'],
 clash:['schedule','registrationGuide']
};
const byDepartment = {
 schedule:['registration','schedule'], registration:['registrationGuide','portal'],
 account:['portal','it'], student_affairs:['studentGuide','contacts'],
 course:['learning','learningGuide'], medical:['studentGuide'], mental_health:['counseling']
};

export function justReferences({category,topic,step,learning,timing,lang,caseSources}) {
 const keys = caseSources || (category==='account' && learning ? ['learning','learningGuide', 'portal']
  : category==='registration' && timing ? ['calendar','portal']
  : step==='sectionFull' || step==='allSectionsFull' ? ['schedule','registrationGuide']
  : byTopic[topic] || byDepartment[category] || []);
 return keys.map(key=>{
  const [ar,en,url,excerpt]=references[key];
  return {title:lang==='ar'?ar:en,url,excerpt};
 });
}
