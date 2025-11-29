import React from "react";
import style from "./Learn.module.css";
import coursesData from "../../../data/courses.json";
// Task4: Import all the required elements from the react-router-dom
import { Link, NavLink, Outlet, useParams } from "react-router-dom";

function Learn() {
  const param=useParams();
  const data=coursesData.find((course)=>course.id===param.courseId)

  return (
    <div className={style.courses_container}>
      <div className={style.top_head}>
        {/* Task4: Create Link to go back to the Courses page */}
        <Link to="/courses"><h2 className={style.back}>{"<<"}</h2></Link>

        {/* Task4: Title of the Course */}
        <h1 className={style.heading}>{data.title}</h1>
      </div>
      <div className={style.chapter_box}>

        <div className={style.chapters}>
          <h1>Chapters</h1>
          <hr />
          <ul>{/*Task4: List of Chapters must be rendered here  */ }
            {data.chapters.map((chap,i)=>{
              return (
                <div className={style.chapterId} key={i}>
                  {/**Task5: create link to each Chapter to outlet chapter details */ }
                  <NavLink to={`${chap.chapter}`} style={({isActive})=>isActive?{color:"blue"}:{color:"white"}}>{chap.title}</NavLink>
                </div>
              )
            })}
          </ul>
        </div>
      
        
        <div className={style.courses}>
          {/**Task5:  Chapter Details Must be rendered here */ }
          <Outlet context={data}/>
        </div>
    </div>
</div>
  );
}

export default Learn;
