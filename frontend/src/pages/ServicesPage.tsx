import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button, Card, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import type { Service, ServiceFilter } from '../types/Service';
import { mockServices } from '../data/mockServices';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setFilters } from '../store/filtersSlice';

const DEFAULT_IMAGE = "/static/img/1.png";

interface ServicesPageProps {
  searchCount: number;
  setSearchCount: React.Dispatch<React.SetStateAction<number>>;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ setSearchCount }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const navigate = useNavigate();
  const appliedFilters = useAppSelector((state) => state.filters.filters);
  const dispatch = useAppDispatch();
  const [tempFilters, setTempFilters] = useState<ServiceFilter>(appliedFilters);

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();

        if (appliedFilters.query) {
          params.append('query', appliedFilters.query);
        }
        if (appliedFilters.minPrice !== undefined && appliedFilters.minPrice !== null) {
          params.append('minPrice', appliedFilters.minPrice.toString());
        }
        if (appliedFilters.maxPrice !== undefined && appliedFilters.maxPrice !== null) {
          params.append('maxPrice', appliedFilters.maxPrice.toString());
        }
        if (appliedFilters.startDate) {
          params.append('startDate', appliedFilters.startDate);
        }
        if (appliedFilters.endDate) {
          params.append('endDate', appliedFilters.endDate);
        }

        const queryString = params.toString();
        const url = queryString ? `/api?${queryString}` : '/api';

        const response = await fetch(url, {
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

        let filteredMock = [...mockServices];

        if (appliedFilters.query) {
          const query = appliedFilters.query.toLowerCase();
          filteredMock = filteredMock.filter(service =>
            service.title.toLowerCase().includes(query) ||
            service.shortDescription.toLowerCase().includes(query) ||
            service.description.toLowerCase().includes(query)
          );
        }

        if (appliedFilters.minPrice !== undefined && appliedFilters.minPrice !== null) {
          filteredMock = filteredMock.filter(service => service.price >= Number(appliedFilters.minPrice));
        }

        if (appliedFilters.maxPrice !== undefined && appliedFilters.maxPrice !== null) {
          filteredMock = filteredMock.filter(service => service.price <= Number(appliedFilters.maxPrice));
        }

        setServices(filteredMock);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [appliedFilters]); 

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTempFilters(prev => ({ ...prev, [name]: value === '' ? undefined : value }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setFilters(tempFilters));
    setSearchCount(prevCount => prevCount + 1);
  };

  const handleResetFilters = () => {
    const emptyFilters: ServiceFilter = {
      query: '',
      minPrice: undefined,
      maxPrice: undefined,
      startDate: undefined,
      endDate: undefined
    };
    setTempFilters(emptyFilters);
    dispatch(setFilters(emptyFilters));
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
      <Form onSubmit={handleSearch}>
        <Row className="mb-3">
          <Col md={12}>
            <Form.Group controlId="searchQuery">
              <Form.Label>Поиск по названию</Form.Label>
              <Form.Control
                type="text"
                name="query"
                placeholder="Найти по названию..."
                value={tempFilters.query || ''}
                onChange={handleFilterChange}
              />
            </Form.Group>
          </Col>
        </Row>

        {/* <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="minPrice">
              <Form.Label>Минимальная цена</Form.Label>
              <Form.Control
                type="number"
                name="minPrice"
                placeholder="От..."
                value={tempFilters.minPrice || ''}
                onChange={handleFilterChange}
                min="0"
                step="0.01"
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="maxPrice">
              <Form.Label>Максимальная цена</Form.Label>
              <Form.Control
                type="number"
                name="maxPrice"
                placeholder="До..."
                value={tempFilters.maxPrice || ''}
                onChange={handleFilterChange}
                min="0"
                step="0.01"
              />
            </Form.Group>
          </Col>
        </Row> */}

        {/* <Row className="mb-4">
          <Col md={6}>
            <Form.Group controlId="startDate">
              <Form.Label>Дата начала</Form.Label>
              <Form.Control
                type="date"
                name="startDate"
                value={tempFilters.startDate || ''}
                onChange={handleFilterChange}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="endDate">
              <Form.Label>Дата окончания</Form.Label>
              <Form.Control
                type="date"
                name="endDate"
                value={tempFilters.endDate || ''}
                onChange={handleFilterChange}
              />
            </Form.Group>
          </Col>
        </Row> */}

        <Row className="mb-4">
          <Col md={6}>
            <Button variant="primary" type="submit" className="w-100">
              Применить фильтры
            </Button>
          </Col>
          <Col md={6}>
            <Button variant="secondary" onClick={handleResetFilters} className="w-100">
              Сбросить фильтры
            </Button>
          </Col>
        </Row>
      </Form>

      <Row className="mb-4">
        <Col className="text-end">
          <div className="btn btn-outline-secondary">
            <i className="fas fa-shopping-cart"></i>
          </div>
        </Col>
      </Row>

      <Row>
        {services.map(service => (
          <Col xs={12} sm={6} md={4} lg={3} key={service.id} className="mb-4">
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
