import React, { useState, useRef, useEffect, use } from 'react';
import ModalWindow from './ModalWindow';
import AllGallery from './AllGallery';
import OnePage from './OnePage';
import ManyPages from './ManyPages';
import WithDesign from './WithDesign';
import WithoutFrame from './WithoutFrame';
import WithoutDesign from './WithoutDesign';
import OnReact from './OnReact';
import OnNext from './OnNext';
import Review from './Review';
import Theme from './Theme';
import ModalMenu from './ModalMenu';
import Resize from './Resize';


function Main() {
  const isPortrait = Resize();
  const { theme, setTheme } = Theme();
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
  });

  const toggleTheme = () => {
    if (isDarkTheme) lightTheme();
    else darkTheme();
    setIsDarkTheme(!isDarkTheme);
  }

  const lightTheme = () => {
    setTheme('light');
  }

  const darkTheme = () => {
    setTheme('dark');
  }

  // Заменить на свои работы
  const renderComponent = () => {
    switch (selectedCategory) {
      case 'All':
        return <AllGallery />;
      case 'OnePage':
        return <OnePage />;
      case 'ManyPages':
        return <ManyPages />;
      case 'WithDesign':
        return <WithDesign />;
      case 'WithoutFrame':
        return <WithoutFrame />;
      case 'WithoutDesign':
        return <WithoutDesign />;
      case 'OnReact':
        return <OnReact />;
      case 'OnNext':
        return <OnNext />;
      default:
        return <AllGallery />
    }
  }

  const [showModal, setShowModal] = useState(false);
  const [showModalMenu, setShowModalMenu] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleOpenModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleOpenModalMenu = () => {
    setShowModalMenu(true);
  };

  const handleCloseModalMenu = () => {
    setShowModalMenu(false);
  };

  const containerRef = useRef(null);
  const reviewWidthRef = useRef(0);

  const reviews = [
    <Review key={1} name='Владислав М.' link='https://t.me/+g_omdoM3faY0ZTky' text='Текст отзыва, оставленного клиентом в телеграм канале, который можно открыть нажав на кнопку в правом верхнем углу этого блока' />,
    <Review key={2} name='Максим Л.' link='https://t.me/+g_omdoM3faY0ZTky' text='Отзыв оставлен Максимом' />,
    <Review key={3} name='Вячеслав К.' link='https://t.me/+g_omdoM3faY0ZTky' text='Подписывайся на телеграм канал с отзывами' />
  ];

  const visibleReviews = 3;

  const handleScroll = () => {
    const box = containerRef.current;
    const width = reviewWidthRef.current * visibleReviews;

    if (box.scrollLeft <= 0) {
      box.style.scrollBehavior = 'auto';
      box.scrollLeft = box.scrollWidth - 2 * width;
      box.style.scrollBehavior = 'smooth';
    }

    if (box.scrollLeft >= box.scrollWidth - width) {
      box.style.scrollBehavior = 'auto';
      box.scrollLeft = width;
      box.style.scrollBehavior = 'smooth';
    }
  };

  const btnPrevReview = () => {
    const box = containerRef.current;
    box.scrollLeft -= reviewWidthRef.current;
  }
  const btnNextReview = () => {
    const box = containerRef.current;
    box.scrollLeft += reviewWidthRef.current;
  }

  useEffect(() => {
    const box = containerRef.current;
    const firstReview = box.querySelector('.review-card');
    reviewWidthRef.current = firstReview.clientWidth;
    const width = reviewWidthRef.current * visibleReviews;

    box.scrollLeft = (box.scrollWidth - width) / 2;
    box.addEventListener('scroll', handleScroll);

    return () => {
      box.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const [scroll, setScroll] = useState(0);

  const scrollUp = () => {
    setScroll(window.scrollY);
  }

  const upButton = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }

  useEffect(() => {
    window.addEventListener('scroll', scrollUp)
  }, [])

  const toBlock = (blockId) => {
    console.log('Trying to scroll to block:', blockId);
    const element = document.getElementById(blockId);
    if (element) {
      console.log('Element found:', element);
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
      // Дополнительный скролл для учета фиксированного хедера
      setTimeout(() => {
        window.scrollBy(0, -110);
      }, 100);
    } else {
      console.log('Element not found for ID:', blockId);
    }
  }

  // Универсальная функция для поиска скроллируемого контейнера
  function getScrollableParent(element) {
    let parent = element.parentElement;
    while (parent) {
      const overflowY = window.getComputedStyle(parent).overflowY;
      if ((overflowY === 'auto' || overflowY === 'scroll') && parent.scrollHeight > parent.clientHeight) {
        return parent;
      }
      parent = parent.parentElement;
    }
    return window;
  }

  return (
    <div>
      <header>
        {isPortrait ? (
          <div className="navigation">
            <div className='menu'>
              <a onClick={upButton}>Обо мне</a>
              <a onClick={() => toBlock('services')}>Услуги</a>
              <a onClick={() => toBlock('portfolio')}>Портфолио</a>
              <a onClick={() => toBlock('reviews')}>Отзывы</a>
              <a onClick={() => toBlock('guarantees')}>Гарантии</a>
            </div>

            <div className="header-buttons">
              <button onClick={handleOpenModal} className="btn" aria-label="Связаться">
                Связаться
              </button>
              <a href="https://t.me/savvyem" target="_blank" className={theme === 'light' ? 'icon telegram light' : 'icon telegram dark'} />
              <a href="https://www.instagram.com/tich0rem/" target="_blank" className={theme === 'light' ? 'icon instagram light' : 'icon instagram dark'} />

              <div className="switch" onClick={toggleTheme}>
                <div className={theme === 'light' ? 'theme light' : 'theme dark'}
                  style={{ transform: isDarkTheme ? 'translateX(38px)' : 'translateX(0px)' }}>
                </div>
              </div>
            </div>
          </div>)
          :
          (<div className='navigation'>
            <div className="switch switch-mobile" onClick={toggleTheme}>
              <div className={theme === 'light' ? 'theme theme-mobile light' : 'theme theme-mobile dark'}
                style={{ transform: isDarkTheme ? 'translateX(8.6vw)' : 'translateX(0)' }}>
              </div>
            </div>

            <div className="header-buttons-mobile">
              <a href="https://t.me/savvyem" target="_blank" className={theme === 'light' ? 'icon icon-mobile telegram light' : 'icon icon-mobile telegram dark'} />
              <a href="https://www.instagram.com/tich0rem/" target="_blank" className={theme === 'light' ? 'icon icon-mobile instagram light' : 'icon icon-mobile instagram dark'} />
              <a onClick={handleOpenModalMenu} className={theme === 'light' ? 'icon-menu light' : 'icon-menu dark'} />
            </div>
          </div>)}
      </header>

      <ModalMenu show={showModalMenu} onClose={handleCloseModalMenu}>
        <a onClick={() => { upButton(); handleCloseModalMenu(); }}>Обо мне</a>
        <a onClick={() => { toBlock('services'); handleCloseModalMenu(); }}>Услуги</a>
        <a onClick={() => { toBlock('portfolio'); handleCloseModalMenu(); }}>Портфолио</a>
        <a onClick={() => { toBlock('reviews'); handleCloseModalMenu(); }}>Отзывы</a>
        <a onClick={() => { toBlock('guarantees'); handleCloseModalMenu(); }}>Гарантии</a>
      </ModalMenu>

      <ModalWindow show={showModal} onClose={handleCloseModal}>
        <h2 style={{ color: '#4824ff', fontSize: isPortrait ? '40px' : '15vw', marginTop: isPortrait ? '' : '0' }}>Контакты</h2>
        {isPortrait ? (
          <p style={{ fontSize: '22px' }}>Вы можете связаться со мной в телеграм <br /> или инстаграм</p>
        )
          : (
            <p style={{ fontSize: '33px' }}>Вы можете связаться со мной в телеграм <br /> или инстаграм</p>
          )}
      </ModalWindow>

      {isPortrait ? (
        <div id="about" className="welcome-block">
          <div className="first-block">
            <h1>Веб-разработчик/программист <span className="title">SavvyEm</span></h1>
            <h2 style={{ marginBottom: "7%", marginTop: "7%" }}>
              Создаю <span style={{ color: "#4824ff" }}>сайты</span><br /> под ваши запросы
            </h2>
            <h3>Занимаюсь веб-разработкой<br />
              на протяжении <span style={{ color: "#4824ff" }}> 3 лет</span></h3>
          </div>

          <div className="main-image-box">
            {/* <img src="./images/1.png" alt='' className="first-image-layer" draggable="false" /> */}
            {/* ДОПОЛНИТЬ ФОТОГРАФИЯМИ */}
            <img src="./images/1.png" alt='' className="second-image-layer" draggable="false" />
            {/* <img src="./images/1.png" alt='' className="third-image-layer" 
            src={theme === 'light' ? './images/1.png' : './images/1-dark.png'}
          draggable="false" />
          <img src="./images/1.png" alt='' className="fourth-image-layer" draggable="false" />
          <img src="./images/1.png" alt='' className="fifth-image-layer" draggable="false" /> */}
          </div>
        </div>)
        :
        (
          <div id="about" className="welcome-block mobile">
            <div className="main-image-box mobile">
              {/* <img src="./images/1.png" alt='' className="first-image-layer mobile" draggable="false" /> */}
              {/* ДОПОЛНИТЬ ФОТОГРАФИЯМИ */}
              <img src="./images/1.png" alt='' className="second-image-layer mobile" draggable="false" />
              {/* <img src="./images/1.png" alt='' className="third-image-layer mobile" 
            src={theme === 'light' ? './images/1.png' : './images/1-dark.png'}
          draggable="false" />
          <img src="./images/1.png" alt='' className="fourth-image-layer mobile" draggable="false" />
          <img src="./images/1.png" alt='' className="fifth-image-layer mobile" draggable="false" /> */}
            </div>

            <div className="first-block mobile">
              <h1>Веб-разработчик/программист <span className="title">SavvyEm</span></h1>
              <h2 style={{ marginBottom: "7%", marginTop: "7%" }}>
                Создаю <span style={{ color: "#4824ff" }}>сайты</span><br /> под ваши запросы
              </h2>
              <h3>Занимаюсь веб-разработкой<br />
                на протяжении <span style={{ color: "#4824ff" }}> 3 лет</span></h3>

              <button onClick={handleOpenModal} className="btn mobile" aria-label="Связаться">Связаться</button>
            </div>
          </div>
        )}

      <div id="services" className={isPortrait ? "services-block" : "services-block mobile"} draggable="false">
        <h1 style={{ fontSize: isPortrait ? '52px' : '10vw' }}>УСЛУГИ</h1>
        <p style={{ fontSize: isPortrait ? '27px' : '6vw' }}>Создаю
          <span style={{ color: "#4824ff" }}> сайты </span>
          по следующим направлениям:</p>

        <div style={{ display: isPortrait ? 'flex' : '' }}>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Одностраничные сайты</p>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Многостраничные сайты</p>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Сайты на React</p>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Сайты на Next.js</p>
        </div>
        <div style={{ display: isPortrait ? 'flex' : '', marginTop: isPortrait ? '16px' : '' }}>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Сайты без фреймворка</p>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Сайты без готового дизайна</p>
          <p className={isPortrait ? 'tag' : 'tag mobile'}><span className={`tag-icon ${theme === 'light' ? 'tag-icon icon-light' : 'tag-icon icon-dark'}
          ${isPortrait ? '' : 'mobile'}`}></span>Сайты с готовым дизайном</p>
        </div>

        <p style={{ fontSize: isPortrait ? "27px" : '6vw' }}>Открыт для сотрудничества и создания сайтов по другим направлениям веб-разработки. <br />
          Детальней готов обсудить при
          <span style={{ color: "#4824ff", cursor: "pointer" }} onClick={handleOpenModal}> личной переписке</span>
        </p>
      </div>

      <div id='portfolio' className='portfolio-block'>
        <div className={isPortrait ? 'first-block' : 'first-block mobile'}>
          <h1 className={isPortrait ? 'main-title' : 'main-title mobile'}>Портфолио</h1>
          <div style={{ position: "absolute", marginLeft: isPortrait ? '-660px' : '80vw' }}>
            <p className={isPortrait ? "gradient-part-one" : 'gradient-part-one mobile'}></p>
            {isPortrait ? (<p className='title-border'>Портф</p>)
              : (<p className='title-border mobile'>Пор</p>)}
          </div>
          <div style={{ position: "absolute", marginLeft: isPortrait ? "620px" : '75vw' }}>
            <p className={isPortrait ? "gradient-part-two" : 'gradient-part-two mobile'}></p>
            {isPortrait ? (<p className="title-border">Фолио</p>)
              : (<p className='title-border mobile'>лио</p>)}
          </div>
          <svg
            className={isPortrait ? "array-icon" : "array-icon mobile"}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            draggable="false"
          >
            <path
              d="M3 11V12C3 16.9706 7.02944 21 12 21C16.9706 21 21 16.9706 21 12V11M8 11L12 15M12 15L16 11M12 15V3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className={isPortrait ? '' : 'filter-scrollbar'}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <p className={`tag ${selectedCategory === 'All' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('All')}>Все работы</p>
            <p className={`tag ${selectedCategory === 'OnePage' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('OnePage')}>Одностраничные</p>
            <p className={`tag ${selectedCategory === 'ManyPages' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('ManyPages')}>Многостраничные</p>
            <p className={`tag ${selectedCategory === 'WithDesign' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('WithDesign')}>С готовым дизайном</p>
            <p className={`tag ${selectedCategory === 'WithoutDesign' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('WithoutDesign')}>Без готового дизайна</p>
            <p className={`tag ${selectedCategory === 'WithoutFrame' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('WithoutFrame')}>Без фреймворка</p>
            <p className={`tag ${selectedCategory === 'OnReact' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('OnReact')}>На React.js</p>
            <p className={`tag ${selectedCategory === 'OnNext' ? 'selected' : ''}
                          ${isPortrait ? '' : 'mobile'}`}
              onClick={() => setSelectedCategory('OnNext')}>На Next.js</p>
          </div>
        </div>

        <div className="content" style={{ marginLeft: "-5vw", marginRight: "-5vw" }}>
          {renderComponent()}
        </div>
      </div>

      <div id="reviews" className={isPortrait ? "review-block" : "review-block mobile"}>
        <h1 style={{ fontSize: isPortrait ? '50px' : '10vw' }}>ОТЗЫВЫ</h1>
        <span className={isPortrait ? "description" : "description mobile"}>Отзывы клиентов</span>
        написанные со своих
        <span className="selecting"> личных аккаунтов. </span>
        <br /> Любой отзыв можно <span className="selecting"> открыть</span>
        в телеграм и <span className="selecting"> спросить</span> от впечатлениях
        работы со мной <br /> у создателя отзыва лично

        <div className={isPortrait ? "review-carousel" : "review-carousel mobile"}>
          <div className={isPortrait ? "review-container" : "review-container mobile"} ref={containerRef}>
            {reviews.slice(-visibleReviews)}
            {reviews}
            {reviews.slice(0, visibleReviews)}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <p className={isPortrait ? "next-button" : "next-button mobile"} style={{ transform: 'rotate(180deg)' }}>
            <p className='array-next-icon' onClick={btnPrevReview} /></p>
          <p className={isPortrait ? "next-button" : "next-button mobile"}>
            <p className="array-next-icon" onClick={btnNextReview} />
          </p>
        </div>
      </div>

      <div id="guarantees" className={isPortrait ? "guarantees-block" : 'guarantees-block mobile'}>
        <h1 style={{ fontSize: isPortrait ? '52px' : '10vw', paddingBottom: isPortrait ? '20px' : '0' }}>ГАРАНТИИ</h1>

        <ol className={isPortrait ? "guarantees-points" : "guarantees-points mobile"}>
          <li className="point">
            Оплату принимаю через платежную систему
            <span style={{ color: '#4824ff' }}> СБП</span>,
            которая контролирует <br />безопасность денежных переводов
          </li>
          <li className="point">
            Убедиться в моей ответственности и профессионализме можно
            <span style={{ color: '#4824ff' }}> написав клиентам</span>,
            <br />оставившим отзывы
            <span style={{ color: '#4824ff' }}> лично </span>
            в любой момент
          </li>
          <li className="point">
            Все <span style={{ color: '#4824ff' }}> авторские права </span>,
            на работу переходят заказчику после выполнения заказа
          </li>
          <li className="point">
            В своих работах использую материалы строго
            <span style={{ color: '#4824ff' }}> разрешенные для личного<br />
              и коммерческого использования</span>
          </li>
        </ol>
      </div>

      <div className="footer">SavvyEm</div>

      <div className={scroll < 1960 ? '' : isPortrait ? 'btn-up' : 'btn-up mobile'} onClick={upButton} aria-label="Наверх"></div>
    </div>
  );
}

export default Main;
