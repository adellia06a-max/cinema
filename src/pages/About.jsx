import React from 'react';

const About = () => {
  return (
    <div className="container">
      <div style={{ 
        textAlign: 'center', 
        padding: '60px 20px', 
        maxWidth: '900px', 
        margin: '0 auto',
        lineHeight: '1.8' 
      }}>
        <h1 style={{ color: '#e50914', fontSize: '3rem', marginBottom: '30px' }}>О проекте MOVIE-KG</h1>
        
        <p style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '40px' }}>
          Добро пожаловать в мир большого кино!  MOVIE-KG — это современная стриминговая платформа, созданная для настоящих ценителей качественного контента. Мы предоставляем доступ к огромной базе фильмов и сериалов, используя актуальные данные мирового кинематографа.
        </p>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px', 
          textAlign: 'left',
          marginTop: '40px' 
        }}>
          <div style={{ background: '#1f1f1f', padding: '20px', borderRadius: '10px' }}>
            <h3 style={{ color: '#e50914' }}> Технологии</h3>
            <p style={{ color: '#b3b3b3', fontSize: '0.95rem' }}>
              Сайт построен на базе React и React Router Dom, что обеспечивает мгновенную загрузку страниц без перезагрузки браузера.
            </p>
          </div>

          <div style={{ background: '#1f1f1f', padding: '20px', borderRadius: '10px' }}>
            <h3 style={{ color: '#e50914' }}> Актуальность</h3>
            <p style={{ color: '#b3b3b3', fontSize: '0.95rem' }}>
              Мы интегрированы с TMDB API, поэтому все новинки, рейтинги и описания обновляются в режиме реального времени.
            </p>
          </div>

          <div style={{ background: '#1f1f1f', padding: '20px', borderRadius: '10px' }}>
            <h3 style={{ color: '#e50914' }}> Адаптивность</h3>
            <p style={{ color: '#b3b3b3', fontSize: '0.95rem' }}>
              Наслаждайтесь просмотром на любом устройстве: от мощного ПК до компактного смартфона. Дизайн полностью подстраивается под вас.
            </p>
          </div>
        </div>

        <p style={{ marginTop: '50px', color: '#b3b3b3', fontStyle: 'italic' }}>
          Наша цель — сделать поиск любимого кино простым, быстрым и эстетически приятным. Спасибо, что выбираете нас!
        </p>
        
        <div style={{ marginTop: '30px', borderTop: '1px solid #333', paddingTop: '20px' }}>
          <p>Версия приложения: <strong>1.2.0</strong></p>
          <p>© 2026 MOVIE-KG Team. Все права защищены.</p>
        </div>
      </div>
    </div>
  );
};

export default About;