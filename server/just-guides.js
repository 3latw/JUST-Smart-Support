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
  'يدعم المكتب الطلبة في الأمور النفسية والأكاديمية والاجتماعية وخدمات الطلبة ذوي الإعاقة.']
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

export function justReferences({category,topic,step,learning,timing,lang}) {
 const keys = category==='account' && learning ? ['learning','learningGuide', 'portal']
  : category==='registration' && timing ? ['calendar','portal']
  : step==='sectionFull' || step==='allSectionsFull' ? ['schedule','registrationGuide']
  : byTopic[topic] || byDepartment[category] || [];
 return keys.map(key=>{
  const [ar,en,url,excerpt]=references[key];
  return {title:lang==='ar'?ar:en,url,excerpt};
 });
}
