import {normalizeSupportText} from './student-support.js';

// Each entry packages common student wording, the supported procedure, and the official links.
// For deadlines, eligibility and existing requests, refer students to the current notice/account.
const cases = [
 ['registration',['admission','admissionFaq'],['طلب التحاق','تقديم قبول','اقدم عالجامعة','موازي ولا تنافس','برنامج موازي','برنامج دولي','apply for admission'],
  'افتح بوابة طلبات الالتحاق وشيّك إعلان البرنامج اللي بدك تقدمله. إذا التقديم مفتوح، أنشئ حساب، فعّل بريدك، وكمّل الطلب وتأكد من اعتماده داخل البوابة.',
  'Check the announcement for your program in the admissions portal. If applications are open, create and activate an account, complete the application, and confirm it was submitted.'],
 ['registration',['admission'],['تفعيل طلب الالتحاق','ايميل التفعيل للقبول','رابط تفعيل القبول','فعل حساب التقديم','admission activation email'],
  'شيّك البريد غير المرغوب فيه وتأكد من عنوان البريد المستخدم لحساب التقديم. من بوابة الالتحاق بتقدر تطلب إعادة إرسال رابط التفعيل.',
  'Check spam and confirm the email used for your admissions account. Use the portal to resend the activation link.'],
 ['registration',['unified','admissionFaq'],['استكمال القبول','طلعلي قبول موحد','قبلت بالتنسيق','قبولي موحد','unified admission'],
  'افتح صفحة استعلام القبول الموحد واتبع دليل الاستكمال لحالتك. بعد ما يظهر رقمك الجامعي تقدر تدخل على خدمات الطالب من رابط صفحة الاستعلام.',
  'Open the unified admission inquiry page and follow its completion guide. Once your student number appears, use the Student Services link on that page.'],
 ['registration',['major','admissionFaq','portal'],['تغيير تخصص','تغيير تخصصي','تحويل تخصص','تحويل تخصصي','اغير تخصصي','احول تخصصي','احول من تخصص','اغير تخصص','change my major','change major'],
  'راجع إعلان تغيير التخصص للفصل المطلوب وشوف إذا التقديم مفتوح لتخصصك. افحص خدمة تغيير التخصص في خدمات الطالب، وبعد التقديم تابع حالة الطلب. إذا انقبل، راجع إجراءات الاستكمال واحتساب المساقات.',
  'Check the current change-of-major notice and the service in Student Services. Track the application and, if accepted, review completion and course-credit instructions.'],
 ['registration',['equivalence','admissionFaq','portal'],['معادلة مواد','اعادل موادي','احتساب مساقات','احسب موادي','معادلة مساقات','معادلة مادة','transfer credit','course equivalency'],
  'إذا حوّلت تخصصك، شوف خيار احتساب المساقات تحت تغيير التخصص في خدمات الطالب. إذا درست المساق خارج الجامعة، راجع خيار المعادلة وتابع اعتماد الكلية من نفس البوابة.',
  'After a major change, check course-credit calculation under Change of Major. For courses taken elsewhere, use the equivalency service and track faculty approval.'],
 ['registration',['admissionFaq','portal'],['طلب فصل اضافي','فصلوني اكاديمي','انفصلت اكاديمي','additional semester','academic dismissal'],
  'افتح خدمات الطالب ← خدمات التسجيل، وافحص خيار «طلب فصل إضافي» إذا ظاهر لحالتك. راجع شروط ومواعيد الفصل الحالي قبل التقديم.',
  'Check Student Services → Registration Services for the additional semester application. Confirm the current conditions and deadline.'],
 ['registration',['calendar','portal','registrationGuide'],['متى التسجيل','موعد تسجيلي','وقت تسجيلي','متى بفتح التسجيل','موعد السحب والاضافة','registration appointment','add drop deadline'],
  'افتح خدمات الطالب لمعرفة وقت التسجيل المخصص إلك. راجع التقويم الجامعي وإعلان التسجيل للفصل لمعرفة فترة التسجيل أو السحب والإضافة. إذا ما ظهر موعدك، خذ نص الرسالة لمراجعة التسجيل.',
  'Check Student Services for your assigned registration time. Use the academic calendar and term notice for the registration or add/drop period.'],
 ['registration',['registrationGuide','schedule'],['رقم سطر المادة','رقم سطر المساق','رقم الخط للمادة','خطتي الاسترشادية','course line number','study plan'],
  'راجع الخطة الاسترشادية في خدمات الطالب عشان تعرف رقم سطر المساق. بعدها ابحث في الجدول الدراسي حسب الكلية والقسم لتشوف الشعب والأوقات.',
  'Find the course line number in the study plan in Student Services. Then use Course Schedule to check sections and times.'],
 ['registration',['registrationGuide','registration'],['تغيير شعبة','اغير شعبتي','ابدل سكشن','اضيف مادة','اسحب مادة','احذف مادة','add a course','drop a course','change section'],
  'تأكد إن فترة التعديل مفتوحة من خدمات الطالب. من تسجيل المساقات شيّك حالة الشعبة وأوقاتها قبل الإضافة أو التبديل. قبل الحذف، راجع أثره على عبء الفصل والمتطلبات. تأكد إن التعديل ظهر ضمن المساقات المسجلة.',
  'Check that changes are open. In Course Registration verify the section and time before adding or switching. Before dropping, check the study load and prerequisites. Confirm the change in registered courses.'],
 ['registration',['portal','registrationUnit'],['اثبات طالب','اثبات اني طالب','شهادة قيد','كشف علامات رسمي','وثيقة تخرج','شهادة تخرج','تصديق كشف','enrollment certificate','official transcript','graduation certificate'],
  'افتح خدمات الطالب وابحث عن طلب الوثائق. اختَر نوع الوثيقة وتحقق من طريقة الاستلام والرسوم الظاهرة لطلبك. إذا الوثيقة مش متاحة بحسابك، راجع وحدة القبول والتسجيل واذكر نوعها واللغة المطلوبة.',
  'Look for document requests in Student Services. Check the delivery options and fees shown for the document. If it is unavailable, contact Registration with the type and language.'],
 ['registration',['portal','registrationUnit'],['تاجيل الفصل','اجل دراستي','انسحاب من الجامعة','اسقاط الفصل','براءة ذمة تخرج','defer semester','withdraw from university','graduation clearance'],
  'راجع خدمات التسجيل في حسابك وحدد الإجراء المطلوب. اقرأ تعليمات الفصل الحالي والأثر على التسجيل والرصيد قبل اعتماد أي طلب. تابع الحالة مع وحدة التسجيل إذا الخيار غايب أو الطلب معلّق.',
  'Check Registration Services for the relevant procedure. Verify the term rules and effect on enrollment and fees before confirming a request. Ask Registration if it is missing or pending.'],
 ['registration',['admissionFaq','newStudent','portal'],['امتحان مستوى','فحص المستوى','مستوى انجليزي','نتيجة امتحان المستوى','اعفاء من المستوى','placement exam','placement test'],
  'إذا بدك موعد امتحان المستوى أو نتيجته، ابدأ بخدمات الطالب وتعليمات المستجدين للفصل. إذا عندك شهادة أو نتيجة من جامعة ثانية، راجع بند المعادلة في أسئلة القبول للتأكد من الطريق المناسب لحالتك.',
  'Check Student Services and the new student instructions for placement test dates and results. For an existing certificate or result, review the exemption and equivalence guidance in the admissions FAQ.'],
 ['registration',['newStudent','registration'],['جدول اول فصل','انا مستجد وين جدولي','جدولي كطالب جديد','جدول الطالب المستجد','first semester timetable'],
  'شيّك دليل المستجدين للاستكمال، وبعد ما تخلص إجراءات القبول ادخل على تسجيل المساقات لمراجعة جدولك. حسب أسئلة القبول الجامعة بتبني جدول أول فصل للمستجدين، وتقدر تتابع الحالة من الحساب.',
  'Check the new student guide and complete admission. Then use Course Registration to see your timetable. The university prepares the first-term timetable for new students.'],
 ['registration',['admissionFaq','equivalence','registrationUnit'],['انتقال من جامعة','انقل من جامعة','احول من جامعة','تحويل من جامعة ثانية','transfer from another university'],
  'ابدأ بأسئلة القبول ووحدة التسجيل للتأكد من مسار القبول أو الانتقال المناسب لبرنامجك. بعد ما يتحدد المسار، راجع إجراءات المعادلة واحصل على وصف المساقات وكشف العلامات بالصيغة اللي تطلبها الكلية.',
  'Confirm the applicable admission or transfer route with Registration. Then review equivalence instructions and ask the faculty which transcript and course descriptions it needs.'],
 ['registration',['registrationGuide','portal','schedule'],['متطلب سابق','مش منزل المتطلب','على حسابي حجز','حجز التسجيل','قيد التسجيل','prerequisite error','registration hold'],
  'راجع خطتك الاسترشادية للتأكد من المتطلب السابق لرمز المساق. إذا ظهر حجز أو قيد ثاني، خذ نص رسالة نظام التسجيل ورمز المادة والشعبة عشان وحدة التسجيل تحدد المطلوب لحسابك.',
  'Check the study plan for the prerequisite. For a hold or other restriction, record the exact registration message, course and section so Registration can review the case.'],
 ['schedule',['exams','calendar'],['جدول امتحانات','متى امتحاني','موعد امتحان المادة','وقت الفاينل','قاعة امتحاني','exam schedule','exam venue'],
  'افتح جدول الامتحانات وابحث برمز المساق. قارن النتيجة مع إعلان مدرس المادة، خصوصًا إذا تغيّر الموعد أو القاعة. إذا ظهر تعارض، دوّن رمزي المساقين والوقت المعروض.',
  'Look up the course code in the exam schedule and compare it with the instructor’s announcement. If exams clash, record both course codes and times.'],
 ['course',['regulations','portal'],['غبت عن الامتحان','غبت عن الميد','فاتني الامتحان','امتحان تكميلي','امتحان تعويضي','عذر طبي للامتحان','غير مكتمل','missed my exam','makeup exam'],
  'راجع تعليمات الأعذار في موقع الجامعة وإعلان كليتك. شيّك خدمات الطالب لخيار تقديم طلب الامتحان التكميلي وتواصل مع الكلية عن المهلة والمستندات المطلوبة لحالتك. جهّز رمز المساق وتاريخ الامتحان.',
  'Check the university excuse rules and your faculty notice. Look for the makeup exam request in Student Services and confirm the deadline and required documents with your faculty.'],
 ['course',['portal','learning'],['اعتراض علامة','العلامة غلط','علامتي مش نازلة','نتيجة الفصل','علامتي ناقصة','grade appeal','missing grade'],
  'قارن نتيجة المساق في خدمات الطالب مع تفاصيل التقييم أو إعلان المدرس. حدّد بند التقييم ورمز المساق والشعبة. إذا الاختلاف مستمر، اسأل المدرس أو القسم عن طريقة المراجعة والمهلة المعتمدة.',
  'Compare the result in Student Services with the course assessment and instructor announcement. Record the assessment, course, and section. Ask the instructor or department about the applicable review procedure.'],
 ['account',['learning','learningGuide','registration'],['المادة مش طالعة عالمودل','المواد مش مبينة بالاي ليرننغ','ما نزلت المادة عالاي لرننج','المساق مش ظاهر','مادة مش ظاهرة على التعليم الالكتروني','course missing in moodle','course missing from e-learning'],
  'اختَر منصة الفصل الصحيح من التعليم الإلكتروني وشيّك My courses بعد دخول Microsoft ببريد الجامعة. قارن مع المساقات المسجلة. إذا المادة مُسجّلة ومش ظاهرة بالمنصة، جهّز رمز المساق والشعبة للدعم.',
  'Select the correct term and check My courses after signing in with your university email. Compare with Course Registration and note the course and section if they differ.'],
 ['account',['learningGuide','portal','itServices'],['ايميلي الجامعي','البريد الجامعي','ايميل الجامعة','outlook الجامعي','office 365','university email','student email'],
  'بتلاقي عنوان بريدك في خدمات الطالب ← معلومات الطالب ← البريد الإلكتروني. إذا الدخول لـ Microsoft ما زبط، تأكد إنك مختار حساب الجامعة. راجع قسم البريد الإلكتروني في خدمات مركز الحاسوب لخيارات المساعدة.',
  'Find your address in Student Services → Student Information → Email. If Microsoft sign-in fails, select your university account and consult the IT email guides.'],
 ['account',['itServices','it'],['المصادقة الثنائية','كود التحقق مش واصل','غيرت تلفوني والمصادقة','مايكروسوفت authenticator','two factor authentication','mfa lost phone'],
  'إذا لسه عندك طريقة تحقق مسجّلة ثانية، جرّبها من شاشة تسجيل الدخول الرسمية. إذا فقدت الوصول للطرق المسجّلة، اطلب من مركز الحاسوب مساعدة بإعادة ضبط وسائل التحقق. اذكر الخطأ بدون مشاركة الرمز.',
  'Try another registered verification method on the official sign-in screen. If you cannot use any registered method, ask university IT for help resetting access. Keep verification codes private.'],
 ['account',['wifi','it'],['واي فاي الجامعة','شبكة الجامعة','انترنت الجامعة','الواي فاي مش راضي يشتغل','campus wifi','campus network'],
  'راجع دليل الشبكة اللاسلكية للجهاز اللي تستخدمه وتأكد إنك مختار شبكة الجامعة الصحيحة. إذا المشكلة بمكان واحد، جرّب بنفس الجهاز بمبنى ثاني. إذا استمرّت، اكتب اسم الشبكة والمبنى ونص الخطأ للدعم.',
  'Follow the wireless guide for your device and verify the network. Try the same device in another building and report the network name, location and error if it persists.'],
 ['account',['portal','itServices','it'],['نسيت كلمة خدمات الطالب','باسورد خدمات الطالب','حساب خدمات الطالب مقفل','خدمات الطالب مش فاتحة','student services password','student portal locked'],
  'افتح الرابط الرسمي لخدمات الطالب من المتصفح، وتأكد من الرقم الجامعي اللي بتحاول تدخل فيه. إذا فقدت كلمة المرور، اتبع خيار الاستعادة الظاهر في بوابة الجامعة أو تعليمات إدارة الحسابات في موقع مركز الحاسوب.',
  'Open the official Student Services link and verify the student number. If you lost the password, use the official recovery option or the IT center’s account help.'],
 ['student_affairs',['payment','portal'],['دفعت وما ظهر الدفع','رسوم الفصل','دفع مرتين','خصم مني مرتين','انخصمت رسوم','دفعت الرسوم','الذمم المالية','tuition payment','duplicate payment'],
  'شيّك حركة الدفع من بوابة الدفع وقارنها برصيد خدمات الطالب. إذا ما ظهرت العملية بعد الخصم أو انخصمت مرتين، دوّن التاريخ والمبلغ ومرجع الإيصال لطلب مراجعة مالية. احتفظ ببيانات البطاقة.',
  'Compare the payment portal and Student Services balance. For a missing or duplicate posted charge, save its date, amount, and receipt reference for review. Keep card details private.'],
 ['student_affairs',['aid','studentGuide'],['وين اقدم منحة','اقدم عمنحة','منحة وقرض','قرض طالب','طلب منحة','مساعدة مالية','مش ظاهر وضع المنحة','student loan','financial aid','scholarship application'],
  'افتح صفحة القروض والمنح وحدد البرنامج المقصود. اتبع رابط وإعلان الدورة الحالية، وتأكد من تقديم الطلب على بوابة الجهة المذكورة بالإعلان. إذا الطلب موجود، تابع حالته هناك.',
  'Find the award in the university loans and scholarships directory. Follow the current notice and the applying organization’s portal. Track submitted applications there.'],
 ['student_affairs',['portal','contacts'],['اسكان الطالبات','اسجل بالسكن','سكن داخلي','طلب السكن','سكن الجامعة','dorm application','university housing'],
  'شيّك إعلان إسكان الطالبات للفصل. إذا التقديم مفتوح، افتح خيار التسجيل في السكن بخدمات الطالب، كمّل البيانات واضغط اعتماد الطلب. إذا ما ظهر الخيار، اسأل دائرة الإسكان عن الفترة وحالة الطلب.',
  'Check the housing notice for the term. When open, use Student Services to complete and submit the housing application. Ask Housing about timing or status if the option is missing.'],
 ['student_affairs',['international','students'],['باص الجامعة','باصات الجامعة','مواصلات الجامعة','خط الباص','النقل للجامعة','university bus','campus transport'],
  'حدّد من وين بدك تركب وإلى أي بوابة. اسأل عن خط اليوم من الجهة المشغّلة وراجع إعلانات الطلبة لأي تغيير. إذا رفعت طلب، اذكر نقطة الركوب واليوم والوقت عشان يسهل التحقق.',
  'Identify the start point and campus gate. Confirm the route with the operator and check student announcements for changes. Include the stop, date, and time in a request.'],
 ['student_affairs',['id','portal'],['طلعلي رفض على الصورة','صورة الهوية مرفوضة','صورة هويتي','طباعة الهوية المؤقتة','اطلع هويه جامعيه','اصدار الهوية الجامعية','student id photo','temporary student id'],
  'افتح خدمات الطالب ← معلومات الطالب ← الصور الشخصية. راجع تنسيق الصورة واحفظ النسخة المعدّلة وتأكد من وضوح الإثبات بالخانة المخصصة. تابع إشعار الاعتماد في البريد الجامعي، وبعده شيّك خيار طباعة الإشعار المؤقت.',
  'In Student Services → Student Information → Personal Photos, check the photo crop and supporting ID image, then save. After the approval email, check the temporary ID print option.'],
 ['student_affairs',['id','contacts'],['ضاعت هويتي الجامعية','ضاع مني هويتي الجامعية','ضاع الكرت الجامعي','بدل فاقد هوية','lost student id','replacement student id'],
  'راجع دليل الهوية وأرسل لشؤون الطلبة استفسار بدل فاقد. حدّد إذا البطاقة مفقودة أو تالفة واسأل عن مكان الاستلام والرسوم الحالية. استخدم قناة الجامعة لتقديم أي وثائق مطلوبة.',
  'Ask Student Affairs about replacing the student card. State whether it is lost or damaged, and confirm current fees and collection arrangements. Submit documents through the university’s official channel.'],
 ['student_affairs',['library','libraryHome'],['استعار كتاب','احجز كتاب','كيف اعير كتاب','كتاب معار','ادور على كتاب بالمكتبة','reserve a book','borrow a book'],
  'ابحث عن العنوان أو اسم المؤلف في فهرس المكتبة وخذ رقم الاستدعاء عشان تحدد مكانه. إذا النسخة معارة، اسأل كاونتر الإعارة عن حجزها بعد الإرجاع.',
  'Search the library catalog by title or author and note the call number. For a book already on loan, ask the circulation desk about reserving it.'],
 ['student_affairs',['libraryHome','library'],['تمديد استعارة','اجدد استعارة','تمديد اعارة','غرامة المكتبة','ضيعت كتاب المكتبة','renew library loan','library fine'],
  'من موقع المكتبة افتح خدمة التجديد واعرض الإعارات المسجلة عليك. إذا ما قبل التجديد أو ظهر بدل فقدان أو غرامة، راجع كاونتر الإعارة مع اسم الكتاب والحالة الظاهرة.',
  'Open the library renewal service and check your loans. For a blocked renewal, lost book, or fine, contact circulation with the book title and status.'],
 ['student_affairs',['libraryHome','library'],['مصادر المكتبة الالكترونية','قواعد بيانات المكتبة','ابحاث من المكتبة','كتب الكترونية','library databases','library e-resources'],
  'افتح موقع مكتبة المئوية وابدأ من المصادر الإلكترونية أو البحث الموحد. إذا طلبت قاعدة البيانات دخول، اتبع رابط المكتبة للحساب أو الوصول من خارج الجامعة.',
  'Start with E-Resources or the library discovery search. If a database requires authentication, follow the library’s sign-in or off-campus access instructions.'],
 ['medical',['clinic'],['كيف احجز بالمركز الصحي','موعد المركز الصحي','عيادة الجامعة','بطاقة التامين الصحي','كيف اراجع المركز الصحي','campus clinic appointment'],
  'افتح صفحة إجراءات المركز الصحي. إذا بدك عيادة اختصاص، احجز عن طريق السجلات الطبية والاستقبال بالقناة المذكورة في الصفحة. خذ بطاقتك الجامعية عند المراجعة.',
  'Check the Health Center procedures page. For a specialty appointment, use the Medical Records and Reception booking channel listed there, and bring your student ID.'],
 ['mental_health',['counseling'],['احكي مع مرشد','حجز ارشاد نفسي','موعد ارشاد نفسي','ارشاد جامعي','توتر من الدراسة','counseling appointment'],
  'افتح صفحة مكتب الإرشاد الجامعي واطلب موعد تواصل خاص. اكتب نوع المساعدة اللي بتحتاجها بشكل عام، وتقدر تحكي التفاصيل للمختص خلال الموعد.',
  'Contact the University Counseling Office for a private appointment. Describe the kind of support in general terms and discuss details with the counselor.'],
 ['student_affairs',['counseling','regulations'],['ذوي الاعاقة','تسهيلات للامتحان','اعاقة حركية','ترتيبات خاصة للامتحانات','disability accommodations','accessible exam'],
  'تواصل مع مكتب الإرشاد الجامعي وخدمات الطلبة ذوي الإعاقة. اذكر نوع التسهيل المطلوب والمساق أو الموعد المتوقع، واسألهم عن آلية الطلب والمستندات عبر قناة خاصة.',
  'Ask the University Counseling and Disability Services office about the accommodation, course or date and the appropriate private channel for any documents.'],
 ['student_affairs',['studentGuide','students'],['نادي طلابي','انضم لنادي','نشاط طلابي','فعالية طلابية','مسابقة باسم الجامعة','student club','student activities'],
  'راجع دليل الطالب وإعلانات الأنشطة من صفحة الطلبة. إذا لقيت فعالية، تواصل مع الجهة المنظمة بالطريقة الموجودة بالإعلان. إذا بدك تمثّل الجامعة، اذكر اسم النشاط واسأل شؤون الطلبة عن الجهة المسؤولة.',
  'Use the student guide and activity announcements on the Students page. Follow the organizer’s instructions or ask Student Affairs about representing the university.'],
 ['student_affairs',['careers','contacts'],['تشغيل الطلبة','اشتغل بالجامعة','وظيفة طالب بالجامعة','شغل للطلاب داخل الجامعة','student employment','campus job'],
  'راجع صفحة برنامج تشغيل الطلبة بعمادة شؤون الطلبة. تابع إعلان التقديم الحالي لمعرفة المتطلبات والجهة المستقبلة للطلبات.',
  'Check the student employment program and the current notice for requirements and application instructions.'],
 ['student_affairs',['international','contacts'],['اقامة طالب','اقامة للوافدين','تجديد الاقامة','انا طالب اجنبي','student residency','residence permit'],
  'ابدأ من مكتب الطلبة العرب والأجانب. راجع أسئلتهم المتكررة وحدّث إثبات الطالب للفصل الحالي إذا طلبوه. خذ قائمة المستندات والمواعيد مباشرة منهم حسب وضعك.',
  'Start with the International Students Office and its FAQ. Confirm whether proof of enrollment for the current term is required and ask the office for the documents and timing for your case.'],
 ['student_affairs',['military','students'],['خدمة العلم','دفتر خدمة التجنيد','تاجيل دفتر العلم','national military service'],
  'راجع إعلان الجامعة الحالي وتواصل مع مكتب شؤون خدمة العلم. اسأل عن الإجراء والوثائق لحالتك، خصوصًا إذا وضع التسجيل تغيّر أو الخدمة مش ظاهرة في حسابك.',
  'Check the current university notice and ask the national service office which procedure and documents apply to your enrollment status.'],
 ['general',['complaints'],['وين اقدم شكوى','بدي اقدم شكوى للجامعة','منصة الشكاوى','اتابع شكوى','رابط الشكاوى','complaint portal','submit a complaint','track a complaint'],
  'من منصة الشكاوى الرسمية اختَر إضافة طلب أو الاستعلام عن طلب موجود. إذا قدّمت طلب، احفظ رقمه وبيانات التحقق لحالك عشان تتابعه من نفس المنصة.',
  'Use the university complaints portal to submit a request or check an existing one. Keep the reference and verification details privately for follow-up.']
];

function searchable(text) {
 return normalizeSupportText(text).replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/)
  .map(word=>word.replace(/^(?:وال|بال|لل|ال)(?=\p{Script=Arabic}{3,}$)/u,'')).join(' ');
}

const indexedCases=cases.map(([category,sources,phrases,ar,en])=>({
 category,sources,answer:{ar,en},phrases:phrases.map(searchable)
}));

export const justCaseCount=cases.length;

export function findJustCase(question) {
 const query=' '+searchable(question)+' ';
 let best=null;
 let bestScore=0;
 for(const entry of indexedCases){
  for(const phrase of entry.phrases){
   // Complete phrases avoid confusing e.g. a login programming question with campus IT.
   if(phrase.length>bestScore && query.includes(' '+phrase+' ')){
    best=entry;
    bestScore=phrase.length;
   }
  }
 }
 return best;
}
