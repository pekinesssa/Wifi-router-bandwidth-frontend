import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  return (
    <Container className="mt-4">
      <div className="page-header">
        <h1>Добро пожаловать в Bandwidth.com</h1>
        <p>
          Мы предоставляем передовые решения для подключения к интернету, адаптированные под нужды вашего бизнеса. 
          Наши услуги обеспечивают надежный и высокоскоростной доступ в интернет, который позволяет вашему бизнесу работать без перебоев.
        </p>
      </div>

      <Row>
        <Col xs={12} md={6}>
          <div className="filter-section">
            <h2>Наши услуги</h2>
            <p>
              Мы предлагаем широкий спектр интернет-пакетов, разработанных для различных размеров бизнеса и требований:
            </p>
            <ul>
              <li>Пакеты для малого бизнеса - Идеально подходят для стартапов и малых офисов</li>
              <li>Корпоративные решения - Надежное подключение для крупных организаций</li>
              <li>Выделенные соединения - Гарантированная пропускная способность для критически важных приложений</li>
              <li>Интеграция с облаком - Бесшовное подключение к облачным сервисам</li>
            </ul>
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="filter-section">
            <h2>Почему выбирают нас?</h2>
            <p>
              Благодаря многолетнему опыту в телекоммуникационной отрасли, мы понимаем, что необходимо бизнесу для успеха в цифровом мире. 
              Наша команда экспертов стремится предоставлять исключительный сервис и поддержку.
            </p>
            <div className="mt-4">
              <Link to="/services">
                <Button variant="primary" size="lg">
                  Посмотреть наши услуги
                </Button>
              </Link>
            </div>
          </div>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col xs={12}>
          <div className="filter-section text-center">
            <h2>Готовы начать?</h2>
            <p className="mb-4">
              Просмотрите наши услуги, чтобы найти идеальное интернет-решение для вашего бизнеса уже сегодня!
            </p>
            <Link to="/services">
              <Button variant="success" size="lg">
                Начать подбор решения
              </Button>
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage;
