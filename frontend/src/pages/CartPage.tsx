import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import type { Service } from '../types/Service';
import { mockCartItems, type CartItem } from '../data/mockCartItems';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>(mockCartItems);
  const [address, setAddress] = useState<string>('ул. Примерная, д. 10, офис 5');
  const [formula, setFormula] = useState<string>('Пропускная способность: 100 Мбит/с');


  useEffect(() => {
    setAddress('ул. Примерная, д. 10, офис 5');
    setFormula('Пропускная способность: 100 Мбит/с');
  }, []);

  const handleRemoveItem = (id: number) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <Container className="mt-4">
      <Button variant="secondary" onClick={handleGoBack} className="mb-4">
        Назад
      </Button>

      <Row className="mb-4">
        <Col>
          <h2>Ваша заявка</h2>
        </Col>
      </Row>


      <Row className="mb-3">
        <Col md={12}>
          <div className="p-3 bg-light rounded">
            <Form.Group controlId="address">
              <Form.Label className="fw-bold">Адрес:</Form.Label>
              <Form.Control
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </Form.Group>
          </div>
        </Col>
      </Row>

            <Row className="mb-4">
        <Col md={12}>
          <div className="p-3 bg-light rounded">
            <Form.Group controlId="formula">
              <Form.Label className="fw-bold">Расчет пропускной способности (Мбит/с):</Form.Label>
              <Form.Control
                type="text"
                value={formula}
                onChange={(e) => setFormula(e.target.value)}
              />
            </Form.Group>
          </div>
        </Col>
      </Row>

   
      <Row className="mb-4">
        <Col className="text-center">
          <p className="fs-5">Количество услуг: {cartItems.length}</p>
        </Col>
      </Row>

  
      {cartItems.length === 0 ? (
        <Row>
          <Col>
            <div className="alert alert-info">Ваша заявка пуста</div>
          </Col>
        </Row>
      ) : (
        <>
          {cartItems.map(item => (
            <Row key={item.id} className="mb-4">
              <Col md={12}>
                <div className="card">
                  <div className="row g-0">
                    <div className="col-md-2">
                      <img 
                        src={item.imageUrl || "/static/img/default-service.png"} 
                        alt={item.title}
                        className="img-fluid rounded-start"
                        style={{ width: '100%', height: '150px', objectFit: 'cover' }}
                      />
                    </div>
                    <div className="col-md-10">
                      <div className="card-body">
                        <div className="d-flex justify-content-between">
                          <h5 className="card-title">{item.title}</h5>
                          <Button 
                            variant="outline-danger" 
                            size="sm" 
                            onClick={() => handleRemoveItem(item.id)}
                          >
                            Удалить
                          </Button>
                        </div>
                        <p className="card-text">{item.description}</p>
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <span className="fw-bold">Цена: {item.price.toFixed(2)} руб.</span>
                          </div>
                          <div className="d-flex align-items-center">
                            <span className="me-2">Количество:</span>
                            <Button 
                              variant="outline-secondary" 
                              size="sm" 
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                            >
                              -
                            </Button>
                            <span className="mx-2">{item.quantity}</span>
                            <Button 
                              variant="outline-secondary" 
                              size="sm" 
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </Button>
                          </div>
                          <div>
                            <span className="fw-bold">Итого: {(item.price * item.quantity).toFixed(2)} руб.</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          ))}

         
          <Row className="mt-4">
            <Col md={12}>
              <div className="p-3 bg-dark text-white rounded text-end">
                <h4>Общая стоимость: {getTotalPrice().toFixed(2)} руб.</h4>
              </div>
            </Col>
          </Row>

  
          <Row className="mt-4">
            <Col className="d-flex justify-content-end">
              <Button variant="success" size="lg">
                Оформить заявку
              </Button>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default CartPage;
