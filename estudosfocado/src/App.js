import React, { useState } from "react";
import { Container } from "react-bootstrap";
import { Card, Row, Col, Button, Form, Accordion } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
// Dados iniciais
const initialFlashcards = [
  { question: "O que é React?", answer: "Uma biblioteca JavaScript para criar interfaces de usuário." },
  { question: "O que é JSX?", answer: "Uma sintaxe que mistura HTML e JS no React." }
];

const initialVideos = [
  { title: "Introdução ao React", url: "https://www.youtube.com/embed/dGcsHMXbSOA" },
  { title: "Hooks no React", url: "https://www.youtube.com/embed/f687hBjwFcM" }
];

const initialPDFs = [
  { title: "Guia React", url: "https://reactjs.org/docs/getting-started.pdf" }
];

function Home() {
  const [flashcards, setFlashcards] = useState(initialFlashcards);
  const [newCard, setNewCard] = useState({ question: "", answer: "" });

  const addFlashcard = () => {
    if (newCard.question && newCard.answer) {
      setFlashcards([...flashcards, newCard]);
      setNewCard({ question: "", answer: "" });
    }
  };

  return (
    <Container className="my-4">
      <h1 className="text-center mb-4">📚 Portal de Estudos</h1>
      <Row>
        {/* Flashcards */}
        <Col md={6}>
          <Card className="mb-3 shadow-sm">
            <Card.Header className="fw-bold">Flashcards</Card.Header>
            <Card.Body>
              <Accordion>
                {flashcards.map((card, idx) => (
                  <Accordion.Item eventKey={idx.toString()} key={idx}>
                    <Accordion.Header>{card.question}</Accordion.Header>
                    <Accordion.Body>{card.answer}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>

              <Form className="mt-3">
                <Form.Group className="mb-2">
                  <Form.Label>Pergunta</Form.Label>
                  <Form.Control
                    type="text"
                    value={newCard.question}
                    onChange={(e) => setNewCard({ ...newCard, question: e.target.value })}
                  />
                </Form.Group>
                <Form.Group className="mb-2">
                  <Form.Label>Resposta</Form.Label>
                  <Form.Control
                    type="text"
                    value={newCard.answer}
                    onChange={(e) => setNewCard({ ...newCard, answer: e.target.value })}
                  />
                </Form.Group>
                <Button onClick={addFlashcard} variant="primary">Adicionar Flashcard</Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        {/* Vídeos */}
        <Col md={6}>
          <Card className="mb-3 shadow-sm">
            <Card.Header className="fw-bold">Vídeos</Card.Header>
            <Card.Body>
              {initialVideos.map((video, idx) => (
                <div key={idx} className="mb-3">
                  <h6>{video.title}</h6>
                  <div className="ratio ratio-16x9">
                    <iframe src={video.url} title={video.title} allowFullScreen></iframe>
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>

          {/* PDFs */}
          <Card className="shadow-sm">
            <Card.Header className="fw-bold">PDFs</Card.Header>
            <Card.Body>
              {initialPDFs.map((pdf, idx) => (
                <div key={idx} className="mb-2">
                  <a href={pdf.url} target="_blank" rel="noreferrer">{pdf.title}</a>
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Orientações */}
      <Card className="mt-4 shadow-sm">
        <Card.Header className="fw-bold">Orientações</Card.Header>
        <Card.Body>
          <ul>
            <li>Estude em blocos de 25 minutos (técnica Pomodoro).</li>
            <li>Revise flashcards diariamente.</li>
            <li>Assista aos vídeos e leia PDFs como complemento.</li>
            <li>Faça anotações e resumos para fixação.</li>
          </ul>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Home;