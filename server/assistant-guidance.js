const supportGuides = {
 account: {
  missingLink: {
   ar: 'بما إنك طلبت الاستعادة والرابط ما وصل، شيّك البريد غير المرغوب فيه وتأكد إنك استخدمت البريد المرتبط بالحساب. إذا لسه ما وصلك، افتح طلب دعم للحساب واذكر اسم النظام ووقت المحاولة.',
   en: 'Since the reset link did not arrive, check spam and confirm you used the email linked to the account. If it is still missing, open an account support ticket with the system name and the time you tried.'
  },
  reset: {
   ar: '1. افتح صفحة الدخول الرسمية للحساب اللي بتحاول تفوت عليه. إذا فيها «نسيت كلمة المرور»، ابدأ منها.\n2. شيّك بريد الاستعادة ومجلد الرسائل غير المرغوب فيها. استخدم رابط الاستعادة من الجهة الرسمية فقط.\n3. إذا ما وصلك الرابط أو فقدت الوصول لبريد الاستعادة، افتح طلب دعم للحساب واكتب اسم النظام ورسالة الخطأ. لا تشارك كلمة المرور أو رمز التحقق.',
   en: '1. Open the official sign-in page for the affected account. Use “Forgot password” if available.\n2. Check your recovery email and spam folder. Use the reset link from the official provider.\n3. If the link does not arrive or you cannot access recovery email, open an account support ticket with the system name and error message. Keep passwords and verification codes private.'
  },
  ar: '1. تأكّد إنك فاتح صفحة الدخول الرسمية للحساب المقصود وجرّب من نافذة خاصة.\n2. إذا الخطأ عن كلمة المرور، استخدم خيار استعادتها إذا كان متاح.\n3. إذا ظل الخطأ، افتح طلب دعم للحساب واذكر اسم النظام ونص رسالة الخطأ. لا تكتب كلمة المرور أو رمز التحقق.',
  en: '1. Check that you are on the correct official sign-in page and try a private browser window.\n2. If the error is about your password, use password recovery if available.\n3. If it persists, open an account support ticket with the system name and error message. Keep passwords and verification codes private.'
 },
 registration: {
  timing: {
   ar: 'لدوام مكتب التسجيل أو موعد فتح وإغلاق التسجيل، راجع الإعلان الرسمي أو التقويم للفصل الحالي. إذا ما لقيت الموعد، افتح طلب لقسم التسجيل وحدّد أي فصل تقصد وهل بتسأل عن دوام المكتب أو فترة تسجيل المواد.',
   en: 'For office hours or the opening and closing dates of registration, check the official announcement or calendar for the current term. If the timing is missing, open a registration ticket and specify the term and whether you mean office hours or course registration.'
  },
  ar: '1. افتح صفحة التسجيل وشوف رسالة الخطأ: شعبة ممتلئة، متطلب سابق، تعارض أو قيد على الحساب.\n2. إذا الشعبة ممتلئة أو فيها تعارض، شيّك الشعب البديلة. إذا ظهر قيد أو متطلب غير متوقع، ارفع طلب للتسجيل مع رمز المادة والشعبة ورسالة الخطأ.\n3. للمواعيد أو الاستثناءات، راجع التقويم أو الإعلان الرسمي للتسجيل.',
  en: '1. Read the registration error and check whether it refers to section capacity, a prerequisite, a schedule conflict, or an account hold.\n2. Check alternative sections for capacity or conflicts. For an unexpected hold or prerequisite, send registration support the course code, section, and error.\n3. Check the official registration announcement or calendar for dates and exceptions.'
 },
 schedule: {
  ar: '1. افتح جدولك وقارن وقت الشعبتين المتعارضتين.\n2. شيّك الشعب البديلة قبل ما تغيّر تسجيلك. إذا ما في بديل، افتح طلب دعم للجدول واذكر رموز الشعب والأيام والساعات.',
  en: '1. Compare the days and times of the two sections on your timetable.\n2. Check alternative sections before changing your registration. If none works, send timetable support the section codes, days, and times.'
 },
 course: {
  ar: 'حدّد المادة والمطلوب. إذا المشكلة بالعلامة أو محتوى المادة، راجع إعلان المادة أو تواصل مع المدرّس عبر القناة المعتمدة. إذا المشكلة بفتح صفحة المادة، افتح طلب دعم واذكر رمز المادة ورسالة الخطأ.',
  en: 'Identify the course and the issue. For a grade or course-content question, check the course announcements or contact the instructor through the approved channel. For a course-page error, send support the course code and error message.'
 },
 student_affairs: {
  ar: 'حدّد الخدمة المطلوبة مثل الرسوم أو المنحة. راجع إعلان الخدمة الرسمي للشروط والمواعيد. إذا عندك خطأ بالدفع أو بحالة الطلب، ارفع طلب لشؤون الطلبة واذكر الخدمة وتاريخ المشكلة بدون بيانات البطاقة.',
  en: 'Identify the service, such as fees or financial aid. Check its official announcement for eligibility and deadlines. For a payment or application-status issue, contact student affairs with the service and date. Keep card details private.'
 },
 medical: {ar:'إذا سؤالك عن ترتيب موعد أو خدمة صحية جامعية، افتح طلب للقسم الطبي واذكر نوع الخدمة المطلوبة فقط.',en:'For appointment or campus health service help, open a request for the medical department and state the service you need.'},
 mental_health: {ar:'إذا بدك ترتّب موعد إرشاد، افتح طلب لقسم الإرشاد النفسي واذكر إنك تفضّل تواصلًا خاصًا لترتيب الموعد.',en:'To arrange a counseling appointment, open a request for counseling and ask for a private follow-up.'}
};

export function supportGuidance(question, category, lang, latestQuestion = question) {
 const language = lang === 'en' || lang === 'ar' ? lang : /\p{Script=Arabic}/u.test(question) ? 'ar' : 'en';
 const reset = category === 'account' && /forgot|reset|recover|نسي[تط]|استعاد|إعادة تعيين|اعادة تعيين/i.test(question);
 const missingLink = category === 'account' && /(?:ما وصل|مش واصل|لم يصل|did not (?:arrive|receive|get)|didn.t (?:arrive|receive|get)|not received).*?(?:الرابط|رابط|الكود|الرمز|البريد|link|code|email)|(?:link|code|email).{0,30}(?:didn.t arrive|did not arrive|not received)/is.test(latestQuestion);
 const registrationTiming = category === 'registration' && /\bwhen\b|office hours|deadline|متى|ايمتى|إيمتى|دوام|ساعات العمل|آخر يوم|اخر يوم/i.test(question);
 let guide = supportGuides[category];
 if (reset) guide = supportGuides.account.reset;
 if (missingLink) guide = supportGuides.account.missingLink;
 if (registrationTiming) guide = supportGuides.registration.timing;
 const clarification = {
  ar:'شو المشكلة اللي بدك تحلها تحديدًا؟ اكتب اسم النظام أو الخدمة وشو ظهر معك. مثل «مش قادر أدخل على الإيليرننغ» أو «بطلعلي تعارض وقت التسجيل».',
  en:'What are you trying to do, and what went wrong? Include the system or service name and the error you saw, such as “I can’t sign in to e-learning” or “registration shows a timetable conflict”.'
 };
 return {answer: (guide || clarification)[language], sources: [], mode: guide ? 'guidance' : 'clarify', category, ...(missingLink ? {step:'missing-recovery-link'} : {})};
}
