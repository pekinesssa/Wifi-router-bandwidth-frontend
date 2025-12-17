import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Spinner, Alert } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import type { Service } from '../types/Service';
import { mockServices } from '../data/mockServices';

const ServiceDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);


  const fetchService = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/package/${id}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
   
      const transformedService: Service = {
        id: data.ID,
        title: data.Title,
        shortDescription: data.ShortDescription,
        description: data.Description,
        status: data.Status,
        price: data.Price,
        imageUrl: data.ImageUrl || "/static/img/.png"
      };
      
      setService(transformedService);
    } catch (err) {
      console.error('Error fetching service:', err);

      const serviceId = parseInt(id || '1');
      const mockService = mockServices.find(service => service.id === serviceId) || mockServices[0];
      setService(mockService);
      setError('Работает в автономном режиме - отображаются тестовые данные');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchService();
  }, [id]);

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
        {/* <Button variant="secondary" onClick={handleGoBack}>
          Назад
        </Button> */}
      </Container>
    );
  }

  if (!service) {
    return (
      <Container className="mt-4">
        <Alert variant="warning">Service not found</Alert>
        {/* <Button variant="secondary" onClick={handleGoBack}>
          Назад
        </Button> */}
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      {/* Cart Icon */}
      <Row className="mb-4">
        <Col className="text-end">
          <div className="btn btn-outline-secondary">
            <i className="fas fa-shopping-cart"></i>
          </div>
        </Col>
      </Row>

      {/* <Button variant="secondary" onClick={handleGoBack} className="mb-4">
        Назад
      </Button> */}

      <Row>
        <Col md={12}>
          <div className="card mb-4">
            <div className="row g-0">
              <div className="col-md-5">
                <img 
                  src={service.imageUrl || "/static/img/default-service.png"} 
                  alt={service.title}
                  className="img-fluid rounded-start"
                  style={{ width: '100%', height: '400px', objectFit: 'cover' }}
                />
              </div>
              <div className="col-md-7">
                <div className="card-body">
                  <h1 className="card-title">{service.title}</h1>
                  <p className="card-text">{service.description}</p>
                  <h2 className="card-text">Стоимость: <span className="text-primary">{service.price.toFixed(2)} руб.</span></h2>
                </div>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ServiceDetailPage;
