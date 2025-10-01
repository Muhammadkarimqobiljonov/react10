import React, { useState } from 'react'
import picturepng from '../assets/picture.png.png'

const Main = () => {
  const [searchTerm, setSearchTerm] = useState(""); // input qiymati

  const users = [
    { id: 1, name: "Ali Akmal", img: "picture.png", position: "Frontend Developer" },
    { id: 2, name: "Malika Qobilova", img: "picture.png", position: "Backend Developer" },
    { id: 3, name: "Diyorbek Norboyev", img: "picture.png", position: "UI/UX Designer" },
    { id: 4, name: "Shahlo Islomova", img: "picture.png", position: "Project Manager" },
    { id: 5, name: "Kamol Abdurahmonov", img: "picture.png", position: "Full Stack Developer" },
    { id: 6, name: "Xurshid Fayzulloyev", img: "picture.png", position: "QA Engineer" },
    { id: 7, name: "Madina Jalilova", img: "picture.png", position: "DevOps Engineer" },
    { id: 8, name: "Sardor Boboyev", img: "picture.png", position: "Data Scientist" },
    { id: 9, name: "Otabek Soliyev", img: "picture.png", position: "Product Owner" },
    { id: 10, name: "Gulnora Matmurodova", img: "picture.png", position: "Marketing Specialist" }
  ];

  // qidiruv bo‘yicha filter
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) // ismni tekshiradi
  );

  return (
    <div>
      {/* 🔍 input qismi */}
      <div className='mb-[20px]'>
        <input
          type="text"
          placeholder="Ism bo‘yicha qidirish..."
          className="border p-2 rounded w-[300px]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)} // inputni yangilash
        />
      </div>

      {/* filter qilingan userlarni chiqarish */}
      <div className='flex flex-wrap gap-[20px] justify-between'>
        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <div key={user.id} className='mb-[10px] w-[570px] h-[110px] bg-[#F6F6F6] shadow-[1px_1px_10px_1px_#00000040] rounded-[15px] flex items-center pl-[20px]'>
              <div className='flex justify-start items-center'>
                <div className='w-[90px] h-[90px] bg-[wheat] flex items-center justify-center rounded-[50px]'>
                  <img className='w-[80px] h-[60px]' src={picturepng} alt="img" />
                </div>
                <div className='pl-[10px]'>
                  <h3 className='text-[black] font-[600] text-[18px]'>{user.name}</h3>
                  <h2 className='text-[gray] font-[400]'>{user.position}</h2>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-red-500">Hech kim topilmadi ❌</p>
        )}
      </div>
    </div>
  );
};

export default Main;
