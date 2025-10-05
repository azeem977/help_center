import React from "react";

import { data, questions } from "../assets/data";



const Help = () => {
 

  return (
    <>
      <section className="header">
        <h1 className="box">How can we help you today?</h1>
        <div className="contain">
          {data.map((category) => (
            <div key={category.id} className="items">
              {category.image && (
                <img src={category.image} alt={category.label} style={{ width: '50px', height: '50px', marginBottom: '10px' }} />
              )}
              <div>{category.label}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="mid">
         <h1>Ask us anything</h1>
         <div className="text">
           <input type="text" placeholder="Write Message" />
           <button>Send Message</button>
         </div>
       </div>

       <footer className="question-card">
         <div className="question-heading">
           <span>Frequently Asked Questions</span>
           <h1>We have answer to your all questions</h1>
           <p>We have a list of frequently asked questions about us</p>
         </div>
         <div className="questions-container">
           {questions.map((question) => (
             <div key={question} className="question-card">
               <p className="quest">{question}</p>
             </div>
           ))}
         </div>
       </footer>
    </>
  );
};

 
export default Help;
