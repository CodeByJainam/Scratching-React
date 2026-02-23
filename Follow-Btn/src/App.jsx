import React, { useState } from "react";

const App = () => {
  const [value,setvalue]=useState(6969);
  const [isFollowing,setisFollowing]=useState(false);
  const follow = ()=>{
    if(isFollowing){
      setvalue(value-1)
    }
    else{
      setvalue(value+1)
    }
    setisFollowing(!isFollowing)
  }
  return (
    <div className="flex justify-center items-center h-[100vh] flex-col">
      <h1 className="text-blue-600 text-3xl font-bold mb-5">Users Display</h1>
      <div className="flex justify-center  border-2 border-black-500 h-80 w-160 ">
        <div className="mt-10 h-50 w-50 rounded-[50%] bg-blue-500"></div>
        <div className="mt-5 ml-5 p-10">
          <h1 className="font-bold text-3xl mb-5">Chrisse</h1>
          <span className="font-semibold text-xl">4018 Sachs Trail</span>
          <br />
          <div className="p-8 flex gap-10">
            <ul>
              <li className="font-bold">Posts</li>
              <li>1841</li>
            </ul>
            <ul>
              <li className="font-bold">Followers</li>
              <li>{value}</li>
            </ul>
            <ul>
              <li>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors hover:cursor-pointer" onClick={follow}>
                  {isFollowing ? "Unfollow" : "Follow"}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
