import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Form, Badge, Spinner, Alert } from 'react-bootstrap';
import './ModeratorPage.css';

interface Estimate {
  ID: number;
  Status: string;
  CreatedAt: string;
  CreatorID: number;
  ModeratorID?: number | null;
  TechnicalCheckResult?: string | null;
}

const ModeratorPage: React.FC = () => {
  const [estimates, setEstimates] = useState<Estimate[]>([]);
  const [filteredEstimates, setFilteredEstimates] = useState<Estimate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const [status, setStatus] = useState<string>('');
  const [createdFrom, setCreatedFrom] = useState<string>('');
  const [createdTo, setCreatedTo] = useState<string>('');

  const [creatorIdFilter, setCreatorIdFilter] = useState<string>('');

  // для short polling
  const POLLING_INTERVAL = 5000; // 5 cсек

  const fetchEstimates = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (status) params.append('status', status);
      if (createdFrom) params.append('created_from', createdFrom);
      if (createdTo) params.append('created_to', createdTo);

      const response = await fetch(`http://localhost:8080/api/estimate?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Ошибка загрузки заявок');
      }
      const data: Estimate[] = await response.json();
      setEstimates(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Неизвестная ошибка');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEstimates();
  }, [status, createdFrom, createdTo]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchEstimates();
    }, POLLING_INTERVAL);

    return () => clearInterval(interval);
  }, [status, createdFrom, createdTo]);

  useEffect(() => {
    if (creatorIdFilter === '') {
      setFilteredEstimates(estimates);
    } else {
      const filtered = estimates.filter(
        (est) => est.CreatorID.toString() === creatorIdFilter
      );
      setFilteredEstimates(filtered);
    }
  }, [estimates, creatorIdFilter]);

  const handleModerate = async (estimateId: number, newStatus: 'completed' | 'rejected') => {
    try {
      const response = await fetch(`http://localhost:8080/api/estimate/${estimateId}/moderate`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Ошибка модерации');
      }

      await fetchEstimates();
      alert(`Заявка ${estimateId} успешно обновлена до статуса "${newStatus}"`);
    } catch (err) {
      alert(`Ошибка: ${err instanceof Error ? err.message : 'Неизвестная ошибка'}`);
    }
  };

  const handleStartTechnicalCheck = async (estimateId: number) => {
    try {
      const response = await fetch(`http://localhost:5000/api/check-estimate/${estimateId}`, {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Ошибка запуска технической проверки');
      }

      const data = await response.json();
      alert(`Техническая проверка запущена для заявки ${estimateId}. ${data.expected_delay}`);
    } catch (err) {
      alert(`Ошибка: ${err instanceof Error ? err.message : 'Убедитесь, что асинхронный сервис запущен на порту 5000'}`);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { variant: string; text: string }> = {
      draft: { variant: 'secondary', text: 'Черновик' },
      pending: { variant: 'warning', text: 'Ожидает' },
      completed: { variant: 'success', text: 'Завершена' },
      rejected: { variant: 'danger', text: 'Отклонена' },
    };

    const statusInfo = statusMap[status] || { variant: 'secondary', text: status };
    return <Badge bg={statusInfo.variant}>{statusInfo.text}</Badge>;
  };

  const getTechnicalCheckBadge = (result?: string | null) => {
    if (!result) {
      return <Badge bg="secondary">Нет данных</Badge>;
    }

    const resultMap: Record<string, { variant: string; text: string }> = {
      approved: { variant: 'success', text: 'Одобрено' },
      rejected: { variant: 'danger', text: 'Отклонено' },
      requires_review: { variant: 'warning', text: 'Треб. проверка' },
      approved_with_notes: { variant: 'info', text: 'Одобрено с зам.' },
    };

    const resultInfo = resultMap[result] || { variant: 'secondary', text: result };
    return <Badge bg={resultInfo.variant}>{resultInfo.text}</Badge>;
  };

  const resetFilters = () => {
    setStatus('');
    setCreatedFrom('');
    setCreatedTo('');
    setCreatorIdFilter('');
  };

  return (
    <Container fluid className="moderator-page mt-4">
      <Row>
        <Col>
          <h2>Панель модератора</h2>
          <p className="text-muted">
            Автообновление каждые {POLLING_INTERVAL / 1000} секунд
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col>
          <Form className="filter-form p-3 border rounded bg-light">
            <h5>Фильтры</h5>
            <Row>
              <Col xs={12} md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Статус</Form.Label>
                  <Form.Select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="">Все</option>
                    <option value="pending">Ожидает</option>
                    <option value="completed">Завершена</option>
                    <option value="rejected">Отклонена</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col xs={12} md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Дата от</Form.Label>
                  <Form.Control
                    type="date"
                    value={createdFrom}
                    onChange={(e) => setCreatedFrom(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col xs={12} md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>Дата до</Form.Label>
                  <Form.Control
                    type="date"
                    value={createdTo}
                    onChange={(e) => setCreatedTo(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col xs={12} md={3}>
                <Form.Group className="mb-3">
                  <Form.Label>ID создателя (фронтенд)</Form.Label>
                  <Form.Control
                    type="number"
                    placeholder="Фильтр по ID"
                    value={creatorIdFilter}
                    onChange={(e) => setCreatorIdFilter(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>
            {/* <Button variant="secondary" size="sm" onClick={resetFilters}>
              Сбросить фильтры
            </Button> */}
          </Form>
        </Col>
      </Row>

      {error && (
        <Row>
          <Col>
            <Alert variant="danger">{error}</Alert>
          </Col>
        </Row>
      )}

      <Row>
        <Col>
          {loading && estimates.length === 0 ? (
            <div className="text-center my-5">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Загрузка...</span>
              </Spinner>
            </div>
          ) : (
            <div className="table-responsive">
              <Table striped bordered hover>
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Статус</th>
                    <th>Дата создания</th>
                    <th>ID создателя</th>
                    <th>ID модератора</th>
                    <th>Техн. проверка</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEstimates.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center">
                        Нет заявок
                      </td>
                    </tr>
                  ) : (
                    filteredEstimates.map((estimate) => (
                      <tr key={estimate.ID}>
                        <td>{estimate.ID}</td>
                        <td>{getStatusBadge(estimate.Status)}</td>
                        <td>{new Date(estimate.CreatedAt).toLocaleString('ru-RU')}</td>
                        <td>{estimate.CreatorID}</td>
                        <td>{estimate.ModeratorID || '—'}</td>
                        <td>{getTechnicalCheckBadge(estimate.TechnicalCheckResult)}</td>
                        <td>
                          <div className="d-flex gap-2 flex-wrap">
                            {estimate.Status === 'pending' && (
                              <>
                                <Button
                                  variant="success"
                                  size="sm"
                                  onClick={() => handleModerate(estimate.ID, 'completed')}
                                >
                                  Завершить
                                </Button>
                                <Button
                                  variant="danger"
                                  size="sm"
                                  onClick={() => handleModerate(estimate.ID, 'rejected')}
                                >
                                  Отклонить
                                </Button>
                              </>
                            )}
                            {!estimate.TechnicalCheckResult && (
                              <Button
                                variant="info"
                                size="sm"
                                onClick={() => handleStartTechnicalCheck(estimate.ID)}
                              >
                                Запустить проверку
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </Table>
            </div>
          )}
        </Col>
      </Row>

      <Row className="mt-3">
        <Col>
          <p className="text-muted small">
            Всего заявок: {filteredEstimates.length}
            {loading && estimates.length > 0 && (
              <Spinner animation="border" size="sm" className="ms-2" />
            )}
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default ModeratorPage;
