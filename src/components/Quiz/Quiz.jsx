// import React, { useRef, useState } from 'react'
// import './Quiz.css'
// import { data } from '../../assets/data';

// const Quiz = () => {

//       let [index,setIndex] = useState(0);
//       let [question,setQuestion] = useState(data[index])
//       let [lock,setLock] =useState(false)
//       let [score,setScore] = useState(0);
//       let [result,setResult] = useState(false);

//       let Option1 = useRef(null);
//       let Option2 = useRef(null);
//       let Option3 = useRef(null);
//       let Option4 = useRef(null);

//       let option_array = [Option1,Option2,Option3,Option4];
      

//       const checkAns = (e,ans) => {
//         if (lock === false) {
//                 if (question.ans===ans) {
//             e.target.classList.add("correct");
//             setLock(true);
//             setScore(prev=>prev+1);
//         }
//         else{
//             e.target.classList.add("wrong");
//             setLock(true);
//             option_array[question.ans-1].current.classList.add("correct")
//         }
            
//         }
    

//       }

//       const next = ()=>{
//            if (lock===true) {
//             if (index === data.length -1) {
//                 setResult(true);
//                 return 0;
                
//             }
//             setIndex(++index);
//             setQuestion(data[index]);
//             setLock(false);
//             option_array.map((option)=>{
//                   option.current.classList.remove("wrong")
//                   option.current.classList.remove("correct")
//                   return null;

//             })
            
//            }
//       }

//   return (
//     <div className='container'>
//        <h1>Quiz App</h1>
//        <hr />
//        {result?<></>:}
//        <h2>{index+1}.{question.question}</h2>
//        <ul>
//            <li ref={Option1}onClick={(e)=>{checkAns(e,1)}}>{question.option1}</li>
//            <li ref={Option2}onClick={(e)=>{checkAns(e,2)}}>{question.option2}</li>
//            <li ref={Option3}onClick={(e)=>{checkAns(e,3)}}>{question.option3}</li>
//            <li ref={Option4}onClick={(e)=>{checkAns(e,4)}}>{question.option4}</li>
//        </ul>
//        <button onClick={next}>Next</button>
//        <div className="index">{index+1}1 of {data.length} 5 question</div>
//     </div>
//   )
// }

// export default Quiz





import React, { useRef, useState } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(data[0]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const Option1 = useRef(null);
  const Option2 = useRef(null);
  const Option3 = useRef(null);
  const Option4 = useRef(null);

  const option_array = [Option1, Option2, Option3, Option4];

  const checkAns = (e, ans) => {
    if (!lock) {
      if (question.ans === ans) {
        e.target.classList.add("correct");
        setScore((prev) => prev + 1);
      } else {
        e.target.classList.add("wrong");
        option_array[question.ans - 1].current.classList.add("correct");
      }
      setLock(true);
    }
  };

  const next = () => {
    if (lock) {
      if (index === data.length - 1) {
        setResult(true);
        return;
      }

      const newIndex = index + 1;
      setIndex(newIndex);
      setQuestion(data[newIndex]);
      setLock(false);

      option_array.forEach((option) => {
        option.current.classList.remove("wrong");
        option.current.classList.remove("correct");
      });
    }
  };

  const reset = () => {
    setIndex(0);
    setQuestion(data[0]);
    setScore(0);
    setLock(false);
    setResult(false);

    option_array.forEach((option) => {
      option.current.classList.remove("wrong");
      option.current.classList.remove("correct");
    });
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />

      {result ? (
        <>
          <h2>Your Score: {score} / {data.length}</h2>
          <button onClick={reset}>Restart</button>
        </>
      ) : (
        <>
          <h2>
            {index + 1}. {question.question}
          </h2>

          <ul>
            <li ref={Option1} onClick={(e) => checkAns(e, 1)}>
              {question.option1}
            </li>
            <li ref={Option2} onClick={(e) => checkAns(e, 2)}>
              {question.option2}
            </li>
            <li ref={Option3} onClick={(e) => checkAns(e, 3)}>
              {question.option3}
            </li>
            <li ref={Option4} onClick={(e) => checkAns(e, 4)}>
              {question.option4}
            </li>
          </ul>

          <button onClick={next}>Next</button>

          <div className="index">
            {index + 1} of {data.length}
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;