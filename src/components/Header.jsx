import React, { useState } from 'react'

const Header = () => {
  const[show , setShow]=useState(false);
//useState : 컴퍼넌트의 상태를 관리해주는 훅 
//false : 초기값
//show : 상태를 만들고 초기값을 false로 지정
//setShow : 상태값을 바꾸는 함수 (업그레이드 한 상태)
  const toggleMenu = ()=>{
    setShow((pShow)=> !pShow);
    
    //! 는 반대값 (참) => ! 반대)
  }

  return (
    <header id='header' role='banner'>
      <section className='header_inner'>
        <h1 className="header_logo">
          <a href="/">portfolio <em>react.js</em></a>
        </h1>
        <nav className={`header_nav ${show ? "show":""}`}role='navigation'aria-label='800이상 메뉴'>
          <ul>
            <li><a href="/">intro</a></li>
            <li><a href="/">skill</a></li>
            <li><a href="/">site</a></li>
            <li><a href="/">port</a></li>
            <li><a href="/">contact</a></li>
          </ul>
        </nav>
        <nav className="header_nav_m" id='headerToggle' role='button' tabIndex={0} onClick={toggleMenu}>
          
          <span></span>
        </nav>
      </section>
    </header>
  )
}

export default Header