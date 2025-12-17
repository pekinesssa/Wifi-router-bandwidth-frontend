import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import type { Service, ServiceFilter } from '../types/Service';
import { mockServices } from '../data/mockServices';

const DEFAULT_IMAGE = "/static/img/1.png";

const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<Service[]>([]);
  
  const [filters, setFilters] = useState<ServiceFilter>({
    query: ''
  });
  
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api', {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        const transformedServices: Service[] = data.map((item: any) => ({
          id: item.ID,
          title: item.Title,
          shortDescription: item.ShortDescription,
          description: item.Description,
          status: item.Status,
          price: item.Price,
          imageUrl: item.ImageUrl ? item.ImageUrl : DEFAULT_IMAGE
        }));

        setServices(transformedServices);
      } catch (err) {
        console.error('Error fetching services:', err);
        console.log('Using mock data as fallback');
        setServices(mockServices);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  useEffect(() => {
    let result = [...services];

    if (filters.query) {
      const query = filters.query.toLowerCase();
      result = result.filter(service =>
        service.title.toLowerCase().includes(query) ||
        service.shortDescription.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query)
      );
    }
    setFilteredServices(result);
  }, [filters, services]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  const handleResetFilters = () => {
    setFilters({ query: '' });
  };

  const handleViewDetails = (id: number) => {
    navigate(`/service/${id}`);
  };
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = DEFAULT_IMAGE;
  };

  if (loading) {
    return (
      <Container className="mt-4">
        <div className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Загрузка...</span>
          </Spinner>
        </div>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col md={8}>
          <Form onSubmit={handleSearch}>
            <Form.Group controlId="searchQuery">
              <Form.Control
                type="text"
                name="query"
                placeholder="Найти..."
                value={filters.query || ''}
                onChange={handleFilterChange}
              />
            </Form.Group>
          </Form>
        </Col>
        <Col md={2}>
          <Button variant="primary" onClick={handleSearch} className="w-100">
            Поиск
          </Button>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col className="text-end">
          <div className="btn btn-outline-secondary">
            <i className="fas fa-shopping-cart"></i>
          </div>
        </Col>
      </Row>

      <Row>
        {filteredServices.map(service => (
          <Col md={4} key={service.id} className="mb-4">
            <Card className="service-card">
              <Card.Img 
                variant="top" 
                src={service.imageUrl || DEFAULT_IMAGE} 
                alt={service.title}
                className="card-img-top"
                onError={handleImageError}
                style={{ objectFit: 'cover', height: '200px' }} 
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title>{service.title}</Card.Title>
                <Card.Text>{service.shortDescription}</Card.Text>
                <Card.Text className="price-tag">Цена: {service.price.toFixed(2)} руб.</Card.Text>
                <div className="btn-group mt-auto">
                  <Button
                    variant="primary"
                    onClick={() => handleViewDetails(service.id)}
                  >
                    Подробнее
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default ServicesPage;