const supportGuides = {
 account: {
  forbidden: {
   ar:'خطأ 403 يعني إن الصفحة رفضت وصولك. إذا بيفتح من جهاز ثاني، جرّب تفتح نفس الرابط من متصفح ثاني على تلفونك وتأكد إنك داخل بالحساب الجامعي الصحيح. إذا ظل 403، ابعث للدعم اسم النظام ورقم الخطأ والجهاز اللي ظهر عليه.',
   en:'A 403 means access to the page was denied. If it opens on another device, try the same link in another browser on your phone and confirm you are signed into the right university account. If 403 persists, send support the system name, error code, and affected device.'
  },
  privateWindowFailed: {
   ar:'بما إن النافذة الخاصة ما فرقت، جرّب تفتح نفس النظام من جهاز ثاني حتى نعرف إذا المشكلة على جهاز واحد. إذا تكرر نفس الخطأ على الجهاز الثاني، افتح طلب دعم واكتب اسم النظام ونص الخطأ اللي ظهر.',
   en:'Since a private window did not help, try the same system on another device to see whether the issue is device-specific. If the same error appears there, open a support ticket with the system name and exact error.'
  },
  loadingProblem: {
   ar:'إذا الإيليرننغ بضل يحمّل، جرّب تفتحه من نافذة خاصة أو متصفح ثاني. إذا ما فتح، جرّب من شبكة ثانية مثل بيانات التلفون. إذا ظل بعلق على أكثر من جهاز وشبكة، ارفع طلب للدعم واذكر وقت المشكلة وهل بتعلق الصفحة من البداية أو بعد تسجيل الدخول.',
   en:'If e-learning keeps loading, try a private window or a different browser. Also try a different connection, such as mobile data. If it still hangs on multiple devices and networks, submit a support ticket with the time and whether the page hangs before or after sign-in.'
  },
  missingLink: {
   ar: 'بما إنك طلبت الاستعادة والرابط ما وصل، شيّك البريد غير المرغوب فيه وتأكد إنك استخدمت البريد المرتبط بالحساب. إذا لسه ما وصلك، افتح طلب دعم للحساب واذكر اسم النظام ووقت المحاولة.',
   en: 'Since the reset link did not arrive, check spam and confirm you used the email linked to the account. If it is still missing, open an account support ticket with the system name and the time you tried.'
  },
  learningPasswordReset: {
   ar:'إذا ناسي كلمة مرور الإيليرننغ، افتح صفحة الدخول الرسمية وشوف إذا فيها «نسيت كلمة المرور». إذا الإيليرننغ بيدخّلك بنفس حساب الجامعة، استرجع كلمة مرور حساب الجامعة من صفحته الرسمية. وإذا ما لقيت خيار الاستعادة أو ما وصلك الرابط، افتح طلب دعم للحساب واذكر إنه خاص بالإيليرننغ.',
   en:'Open the official e-learning sign-in page and look for “Forgot password.” If the platform uses your university account, recover that account through its official sign-in page. If recovery is unavailable or the link never arrives, open an account support ticket and mention e-learning.'
  },
  reset: {
   ar: '1. افتح صفحة الدخول الرسمية للحساب اللي بتحاول تفوت عليه. إذا فيها «نسيت كلمة المرور»، ابدأ منها.\n2. شيّك بريد الاستعادة ومجلد الرسائل غير المرغوب فيها. استخدم رابط الاستعادة من الجهة الرسمية فقط.\n3. إذا ما وصلك الرابط أو فقدت الوصول لبريد الاستعادة، افتح طلب دعم للحساب واكتب اسم النظام ورسالة الخطأ. لا تشارك كلمة المرور أو رمز التحقق.',
   en: '1. Open the official sign-in page for the affected account. Use “Forgot password” if available.\n2. Check your recovery email and spam folder. Use the reset link from the official provider.\n3. If the link does not arrive or you cannot access recovery email, open an account support ticket with the system name and error message. Keep passwords and verification codes private.'
  },
  ar: '1. تأكّد إنك فاتح صفحة الدخول الرسمية للحساب المقصود وجرّب من نافذة خاصة.\n2. إذا الخطأ عن كلمة المرور، استخدم خيار استعادتها إذا كان متاح.\n3. إذا ظل الخطأ، افتح طلب دعم للحساب واذكر اسم النظام ونص رسالة الخطأ. لا تكتب كلمة المرور أو رمز التحقق.',
  en: '1. Check that you are on the correct official sign-in page and try a private browser window.\n2. If the error is about your password, use password recovery if available.\n3. If it persists, open an account support ticket with the system name and error message. Keep passwords and verification codes private.'
 },
 registration: {
  sectionFull: {
   ar:'واضح إن المشكلة بالشعبة نفسها. شوف إذا في شعبة ثانية لنفس المادة بتناسب جدولك. إذا ما في، ارفع طلب لقسم التسجيل وحط رمز المادة ورقم الشعبة، واسأل عن البدائل المتاحة.',
   en:'The issue is the section capacity or availability. Check whether another section of the same course fits your schedule. If none does, contact registration with the course and section codes and ask about available alternatives.'
  },
  allSectionsFull: {
   ar:'بما إن باقي الشعب كمان ممتلئة، ارفع طلب لقسم التسجيل. اكتب رمز المادة وأرقام الشعب اللي فحصتها، واسأل إذا في قائمة انتظار أو إذا ممكن يفتحوا مقعد. إذا موعد التسجيل قريب، اكتبه بالطلب.',
   en:'Since the other sections are full too, contact registration. Include the course code and the sections you checked, and ask about a waitlist or a seat opening. Mention the registration deadline if one is approaching.'
  },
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

const normalizeDialect = text => text.toLowerCase().normalize('NFKC')
 .replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
const section = /شعب|سكشن|مقعد|section|seat/;
const full = /فل(?!\p{L})|ممتل|مسكر|مغلق|\bfull\b|closed|no seats/u;
const allFull = /(?:كلهم|كلهن|كل[ -]?(?:ال)?شعب|الباقي).{0,18}(?:فل|ممتل|مسكر)|(?:ما في|مفيش|مافي) (?:ولا )?(?:شعبه|شعب) (?:فاضي|متاح)|all (?:of them|sections|the other sections).{0,18}full/;
const recoveryMissing = /(?:ما وصل|مش واصل|لم يصل|did not (?:arrive|receive|get)|didn.t (?:arrive|receive|get)|not received).*?(?:الرابط|رابط|الكود|الرمز|البريد|link|code|email)|(?:link|code|email).{0,30}(?:didn.t arrive|did not arrive|not received)/i;
const accessProblem = /(?:مش|ما) (?:قادر )?(?:بفتح|بقدر افوت|افوت|بدخل)|\b(?:sign[ -]?in|log[ -]?in)\b|صلاحيات|access denied|403/;
const learningPlatform = /(?:اي?ل[ -]?ي?[ -]?ر[ -]?ن+[ -]?(?:ي?ن)?[نغجق]+|التعلم الالكتروني|مودل|moodle|e[ -]?learn(?:ing)?)/;
const forgot = /نسيت|نسينا|ناسي|نسيان|نسي |\bforgot\b|\breset\b|\brecover\b|استعاد|اعاده تعيين/;
const passwordMention = /كلمه (?:المرور|السر)|كلمه مرور|رمز الدخول|باس[ -]?ورد|\bpassword\b/;
const impliedPassword = /(?:^|[^\p{L}])كلمت(?:ه|ها|ي|و)(?!\p{L})/u;
const accountContext = /حساب|بوابه|بريد جامعي|account|portal/;
const stillFailing = /نفس (?:الاشي|المشكله|الخطا|الايرور)|ما زبط|ما اشتغل|لس[اه].{0,15}(?:نفس|ما |مش )|still.{0,18}(?:same|not|fail|won.t)|same error/;
const privateWindow = /نافذه خاصه|تصفح خفي|private (?:window|browsing)|incognito/;
const loadingProblem = /معلق|بعلق|عالق|علق(?:\s|$)|بضل (?:يلف|يحمل)|ما بخلص تحميل|مش راضي يحمل|keeps loading|stuck loading|freezes|frozen/;

export function interpretSupportTurn(question,previousQuestion='',previousReply='') {
 const current = normalizeDialect(question);
 const previous = normalizeDialect(previousQuestion);
 if (allFull.test(current) && (section.test(current) || section.test(previous))) return {category:'registration', step:'allSectionsFull'};
 if (section.test(current) && full.test(current)) return {category:'registration',step:'sectionFull'};
 if (/\b403\b|\baccess denied\b/.test(current)) return {category:'account',step:'forbidden'};
 if (recoveryMissing.test(current)) return {category:'account',step:'missingLink'};
 const isLearning = learningPlatform.test(current) || learningPlatform.test(previous);
 const isAccount = isLearning || accountContext.test(current) || accountContext.test(previous);
 const wordAfterPassword = current.match(/(?:^|[^\p{L}])كلمه\s+(\S+)/u)?.[1] || '';
 const namedPassword = learningPlatform.test(wordAfterPassword) || accountContext.test(wordAfterPassword);
 if (forgot.test(current) && (passwordMention.test(current) || namedPassword || (isAccount && impliedPassword.test(current)))) {
  return {category:'account',step:isLearning ? 'learningPasswordReset' : 'reset'};
 }
 if (stillFailing.test(current) && !section.test(current) && privateWindow.test(normalizeDialect(previousReply))) return {category:'account',step:'privateWindowFailed'};
 if (isLearning && loadingProblem.test(current)) return {category:'account',step:'loadingProblem'};
 if (learningPlatform.test(current) && accessProblem.test(current)) return {category:'account'};
 if (section.test(current) && /سجل|تسجيل|اضاف|enroll|register/.test(current)) return {category:'registration'};
 return null;
}

export function supportGuidance(question, category, lang, latestQuestion = question, step) {
 const language = lang === 'en' || lang === 'ar' ? lang : /\p{Script=Arabic}/u.test(question) ? 'ar' : 'en';
 const reset = category === 'account' && forgot.test(normalizeDialect(question));
 const missingLink = category === 'account' && recoveryMissing.test(latestQuestion);
 const registrationTiming = category === 'registration' && /\bwhen\b|office hours|deadline|متى|ايمتى|إيمتى|دوام|ساعات العمل|آخر يوم|اخر يوم/i.test(question);
 let guide = supportGuides[category];
 if (reset) guide = supportGuides.account.reset;
 if (missingLink) guide = supportGuides.account.missingLink;
 if (registrationTiming) guide = supportGuides.registration.timing;
 const specificGuide = step && supportGuides[category]?.[step];
 if (specificGuide) guide = specificGuide;
 const clarification = {
  ar:'شو المشكلة اللي بدك تحلها تحديدًا؟ اكتب اسم النظام أو الخدمة وشو ظهر معك. مثل «مش قادر أدخل على الإيليرننغ» أو «بطلعلي تعارض وقت التسجيل».',
  en:'What are you trying to do, and what went wrong? Include the system or service name and the error you saw, such as “I can’t sign in to e-learning” or “registration shows a timetable conflict”.'
 };
 return {answer: (guide || clarification)[language], sources: [], mode: guide ? 'guidance' : 'clarify', category};
}
