import React from 'react';

const News = () => {
 
  const newsData = [
    {
      id: 1,
      title: "Премьера нового 'Бэтмена' перенесена на 2026 год",
      date: "02.03.2024",
      desc: "Студия Warner Bros. официально подтвердила, что производство задерживается из-за забастовок сценаристов.",
      img: "https://beam-images.warnermediacdn.com/BEAM_LWM_DELIVERABLES/dfa50804-e6f6-4fa2-a732-693dbc50527b/37082735-6715-11ef-96ad-02805d6a02df?host=wbd-images.prod-vod.h264.io&partner=beamcom&w=500"
    },
    {
      id: 2,
      title: "Кристофер Нолан получил свой первый Оскар",
      date: "01.03.2024",
      desc: "Фильм 'Оппенгеймер' стал триумфатором премии, забрав главные награды вечера, включая лучший фильм.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHdT5_RTwoB--bAfr04YlN_9KQuPNhnBSbWA&s"
    },
    {
      id: 3,
      title: "Netflix анонсировал 2 сезон 'Игры в кальмара'",
      date: "28.02.2024",
      desc: "Релиз запланирован на конец года. Сюжет будет сосредоточен на мести главного героя организаторам игр.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZOfVDdXGrKzyVeIN3C3BgeyVj_rH37Uvo3w&s"
    }
  ];

  return (
    <div className="container">
      <h1 className="section-title">Новости кино</h1>
      <div className="news-container">
        {newsData.map((item) => (
          <div key={item.id} className="news-card">
            <img src={item.img} alt={item.title} />
            <div className="news-content">
              <span className="news-date">{item.date}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <button className="read-more">Читать полностью</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;