import React, { useState, useMemo } from 'react';
import { Trash2,Search, Plus, Edit, X, Users, UserMinus, UserCheck, Edit2 } from 'lucide-react';

const StudentManagement = () => {
  // 1. حالة البيانات (States)
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingCourseId, setEditingCourseId] = useState(null);
  
  /* [LOGIC] هنا يتم استيراد البيانات من قاعدة البيانات مستقبلاً 
     useEffect(() => { fetchStudents().then(setStudents) }, [])
  */
  const [students, setStudents] = useState([
    { id: 1, name: "Ahmed Hussien", age: 22, course: "5528", country: "Kuwait", date: "2026-01-01", status: "Active" },
    { id: 2, name: "Youssef Jarrah", age: 20, course: "4377", country: "Turkey", date: "2026-01-01", status: "WithdrawnWithoutPay" },
    { id: 3, name: "Shahad Al-Shamsi", age: 21, course: "4491", country: "Oman", date: "2026-01-04", status: "Active" },
    { id: 4, name: "Rateb Alnaal", age: 25, course: "4891", country: "Syria", date: "2026-01-17", status: "WithdrawnWithPay" },
    { id: 5, name: "Rateb ", age: 21, course: "", country: "Syria", date: "2026-01-07", status: "Active" },

  ]);

  // 2. الحسابات التلقائية (Computed Properties)
  const stats = useMemo(() => {
    return {
      total: students.length,
      active: students.filter(s => s.status === "Active").length,
      withdrawnWithoutPay: students.filter(s => s.status === "WithdrawnWithoutPay").length,
      withdrawnWithPay:students.filter(s=>s.status === "WithdrawnWithPay").length
    };
  }, [students]);

  // 3. منطق البحث (Filtering)
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.course.includes(searchTerm)
  );

  // 4. تغيير حالة الطالب (Toggle Status)
  const updateStatus = (id , newStatus) => {
    /* [LOGIC] هنا يتم إرسال طلب تحديث لقاعدة البيانات (PATCH Request) */
    
    setStudents(prev => prev.map( s =>
       s.id === id ? { ...s, status:newStatus } : s
    ));
  };

  const deleteStudent = (id)=>{
const confirmDelete = window.confirm("هل انتم متأكد من حذف الطالب ؟ ");
    
    if (confirmDelete) {
      /* [LOGIC] هنا يتم إرسال طلب الحذف لقاعدة البيانات 
         مثال: await axios.delete(`/api/students/${id}`)
      */
      
      // تحديث الحالة محلياً لحذف الطالب من الجدول والإحصائيات فوراً
      setStudents(prev => prev.filter(student => student.id !== id));
      
    }
  }

const updateStudentCourse = (studentId, newCourse) => {
  setStudents(prev => prev.map(s => 
    s.id === studentId ? { ...s, course: newCourse } : s
  ));
  setEditingCourseId(null);
}
  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans" dir="rtl">
      {/* القسم العلوي: الإحصائيات */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="إجمالي الطلاب" value={stats.total} icon={<Users size={28}/>} color="blue" />
        <StatCard title="الطلاب الفعالين" value={stats.active} icon={<UserCheck size={28}/>} color="green" />
        <StatCard title="الطلاب المنسحبين مع اجرة " value={stats.withdrawnWithPay} icon={<UserMinus size={28}/>} color="yellow" />
        <StatCard title="الطلاب المنسحبين بدون اجرة " value={stats.withdrawnWithoutPay} icon={<UserMinus size={28}/>} color="red" />

       {/* المخطط الدائري المطور لثلاث حالات */}
<div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-around">
  <div className="relative w-20 h-20">
    <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
      {/* الدائرة الخلفية الرمادية */}
      <circle cx="18" cy="18" r="16" fill="none" className="stroke-gray-100" strokeWidth="3" />
      
      {/* 1. قطاع الطلاب الفعّالين (Active) - اللون الاخضر */}
      <circle
        cx="18" cy="18" r="16" fill="none"
        className="stroke-green-500 transition-all duration-500"
        strokeWidth="3"
        strokeDasharray={`${(stats.active / stats.total) * 100} 100`}
        strokeDashoffset="0"
      />

      {/* 2. قطاع منسحب مع أجرة (WithdrawnWithPay) - اللون الاصفر*/}
      <circle
        cx="18" cy="18" r="16" fill="none"
        className="stroke-yellow-500 transition-all duration-500"
        strokeWidth="3"
        strokeDasharray={`${(stats.withdrawnWithPay / stats.total) * 100} 100`}
        strokeDashoffset={`-${(stats.active / stats.total) * 100}`}
      />

      {/* 3. قطاع منسحب بدون أجرة (WithdrawnWithoutPay) - اللون الأحمر */}
      <circle
        cx="18" cy="18" r="16" fill="none"
        className="stroke-red-500 transition-all duration-500"
        strokeWidth="3"
        strokeDasharray={`${(stats.withdrawnWithoutPay / stats.total) * 100} 100`}
        strokeDashoffset={`-${((stats.active + stats.withdrawnWithPay) / stats.total) * 100}`}
      />
    </svg>
    <div className="absolute inset-0 flex items-center justify-center text-[9px] font-black uppercase text-gray-400">Status</div>
  </div>

  {/* مفتاح الألوان (Legend) */}
  <div className="text-[10px] space-y-1.5 font-bold">
    <div className="flex items-center">
      <span className="w-2.5 h-2.5 bg-green-500 ml-1.5 rounded-sm"></span>
      <span className="text-gray-600">فعال </span>
    </div>
    <div className="flex items-center">
      <span className="w-2.5 h-2.5 bg-yellow-500 ml-1.5 rounded-sm"></span>
      <span className="text-gray-600">منسحب بأجرة </span>
    </div>
    <div className="flex items-center">
      <span className="w-2.5 h-2.5 bg-red-500 ml-1.5 rounded-sm"></span>
      <span className="text-gray-600">منسحب بدون اجرة </span>
    </div>
  </div>
</div>
</div>

      {/* شريط التحكم */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="ابحث باسم الطالب أو رقم الدورة..." 
            className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2.5 rounded-lg shadow-lg shadow-blue-200 transition-all active:scale-95 font-bold"
        >
          <Plus size={20} /> إضافة طالب جديد
        </button>
      </div>

      {/* جدول البيانات */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto -mx-4 md:mx-0  ">
        <div className="min-w-150 px-4 md:px-0">
        <table className="w-full text-right  ">
          <thead className="bg-gray-50 text-gray-500 md:text-sm text-xs">
            <tr>
              <th className="p-4 font-semibold ">اسم الطالب</th>
              <th className="p-4 font-semibold text-center ">العمر</th>
              <th className="p-4 font-semibold text-center">رقم الدورة</th>
              <th className="p-4 font-semibold ">البلد</th>
              <th className="p-4 font-semibold  ">التاريخ</th>
              <th className="p-4 font-semibold text-center">الحالة</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                <td className="p-4 font-bold text-gray-800">{student.name}</td>
                <td className="p-4 text-center text-gray-600 ">{student.age}</td>
                <td className="p-4 w-40">
  {editingCourseId === student.id ? (
    // عند الضغط: تظهر قائمة منسدلة بالدورات المتاحة لهذا الطالب
    <select 
      autoFocus
      className="w-full p-1.5 border-2 border-blue-400 rounded-xl text-xs font-bold outline-none bg-white shadow-lg animate-in fade-in zoom-in duration-150"
      value={student.course || null}
      onChange={(e) => updateStudentCourse(student.id, e.target.value)}
      onBlur={() => setEditingCourseId(null)} // إغلاق إذا ضغط المستخدم خارجها
    >
      <option value="">اختر الدورة...</option>
      
      {/* [LOGIC] هنا يتم عمل map للدورات المسجلة لهذا الطالب في قاعدة البيانات */}
      {/* مثال لبيانات تجريبية */}
      <option value="4466">لغة عربية مستوى 2 مرحلة 2  (4466)</option>
      <option value="7722">انجليزي مبتدئ  (7722)</option>
      <option value="9910">قران كريم تهجئة (9910)</option>
    </select>
  ) : (
    // وضع العرض العادي
    <div 
      onClick={() => setEditingCourseId(student.id)}
      className={`group relative cursor-pointer px-3 py-1.5 rounded-lg font-mono font-black text-center transition-all duration-200 ${
        student.course 
          ? 'text-blue-700 bg-blue-50 hover:bg-blue-100 border border-transparent' 
          : 'text-red-700 bg-red-100 border-2 border-red-200 animate-pulse'
      }`}
    >
      {student.course  || "لا توجد دورة ⚠️"}
      
      {/* أيقونة صغيرة تظهر عند الحوم بالماوس للدلالة على إمكانية التعديل */}
      <span className="hidden group-hover:inline-block absolute -top-2 -right-2 bg-blue-600 text-white rounded-full p-0.5 shadow-md">
         <Edit size={10} />
      </span>
    </div>
  )}
</td>
                <td className="p-4 text-gray-600  ">{student.country}</td>
                <td className="p-4 text-gray-500  ">{student.date}</td> 
                <td className="p-4 flex items-center justify-center gap-2">
                 <select 
    value={student.status}
    onChange={(e) => updateStatus(student.id, e.target.value)}
    className={`px-2 py-1 ml-4 rounded-full  text-xs font-bold border-none outline-none cursor-pointer transition-colors ${
      student.status === 'Active' ? 'bg-green-100 text-green-700' : 
      student.status === "WithdrawnWithoutPay" ? 'bg-red-100 text-red-700' : 
     student.status === "WithdrawnWithPay" ? 'bg-yellow-100 text-yellow-700':
'bg-yellow-100 text-yellow-700'
     
    }`}
  >
    <option value="Active">فعال</option>
    <option value="WithdrawnWithoutPay">منسحب بدون اجرة </option>
    <option value="WithdrawnWithPay">منسحب مع اجرة </option>
            
                  </select>
                  <button
                  onClick={()=>deleteStudent(student.id)}
                  className="p-3 hover:bg-red-100 rounded-lg text-red-600 transition-colors">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      

      {/* النافذة المنبثقة Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setShowModal(false)}></div>
          
          <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-gray-800">إضافة طالب منضم</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400">
                <X size={24} />
              </button>
            </div>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">البحث عن طالب</label>

                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="اكتب اسم الطالب أو الرمز التعريفي..." 
                    className="w-full p-3 pr-10 border border-gray-200 rounded-xl bg-blue-50/50 focus:ring-2 focus:ring-blue-500 outline-none transition-all" 
                  />
                  <Search className="absolute left-3 top-3 text-gray-400" size={20} />
                </div>
                <p className="text-xs text-blue-500 mt-2 font-medium underline cursor-help">
                  * سيتم سحب البيانات (العمر، البلد) تلقائياً عند اختيار الطالب.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">الدورة المطلوبة</label>
                  <select className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500">
                    <option>اختر الدورة...</option>
                    <option> (4466)</option>
                    <option> (7722)</option>
                 </select>
                  <p className="text-xs text-blue-500 mt-2 font-medium underline cursor-help">
                    (غير اجباري ) يمكنك تعبئة رقم الدورة لاحقا اذا لم يتم انشائها
                </p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">تاريخ الانضمام</label>
                  <input type="date" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 transition-all hover:-translate-y-1">
                تأكيد إضافة الطالب
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// مكون بطاقة الإحصائيات الصغير
const StatCard = ({ title, value, icon, color }) => {
  const colorMap = {
    blue: "bg-blue-50 border-blue-200 text-blue-600",
    green: "bg-green-50 border-green-200 text-green-600",
    red: "bg-red-50 border-red-200 text-red-600",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-600",
  };

  return (
    <div className={`${colorMap[color]} p-6 rounded-2xl border flex items-center justify-between shadow-sm`}>
      <div>
        <p className="text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-black">{value}</h3>
      </div>
      <div className="opacity-80">{icon}</div>
    </div>
  );
};

export default StudentManagement;