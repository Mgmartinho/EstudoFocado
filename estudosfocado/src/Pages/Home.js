// App.js
import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form, Accordion, Navbar, Nav } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaBook, FaVideo, FaFilePdf, FaLightbulb } from "react-icons/fa";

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
    <div style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="mb-4">
        <Container>
          <Navbar.Brand href="#">📚 Estudo Focado</Navbar.Brand>
          <Navbar.Toggle aria-controls="navbar-nav" />
          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link href="#flashcards">Flashcards</Nav.Link>
              <Nav.Link href="#videos">Vídeos</Nav.Link>
              <Nav.Link href="#pdfs">PDFs</Nav.Link>
              <Nav.Link href="#orientacoes">Orientações</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container>
        {/* Flashcards */}
        <section id="flashcards" className="mb-5">
          <h2 className="mb-3 text-primary"><FaBook /> Flashcards</h2>
          <Row xs={1} md={2} lg={3} className="g-4">
            {flashcards.map((card, idx) => (
              <Col key={idx}>
                <Card className="shadow-sm h-100 hover-shadow">
                  <Card.Body>
                    <Card.Title>{card.question}</Card.Title>
                    <Card.Text>{card.answer}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Adicionar Flashcard */}
          <Card className="mt-4 shadow-sm p-3 bg-light">
            <h5 className="mb-3">Adicionar novo flashcard</h5>
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Pergunta</Form.Label>
                <Form.Control
                  type="text"
                  value={newCard.question}
                  onChange={(e) => setNewCard({ ...newCard, question: e.target.value })}
                  placeholder="Digite a pergunta"
                />
              </Form.Group>
              <Form.Group className="mb-2">
                <Form.Label>Resposta</Form.Label>
                <Form.Control
                  type="text"
                  value={newCard.answer}
                  onChange={(e) => setNewCard({ ...newCard, answer: e.target.value })}
                  placeholder="Digite a resposta"
                />
              </Form.Group>
              <Button onClick={addFlashcard} variant="primary">Adicionar Flashcard</Button>
            </Form>
          </Card>
        </section>

        {/* Vídeos */}
        <section id="videos" className="mb-5">
          <h2 className="mb-3 text-danger"><FaVideo /> Vídeos</h2>
          <Row xs={1} md={2} className="g-4">
            {initialVideos.map((video, idx) => (
              <Col key={idx}>
                <Card className="shadow-sm h-100">
                  <Card.Body>
                    <Card.Title>{video.title}</Card.Title>
                    <div className="ratio ratio-16x9">
                      <iframe src={video.url} title={video.title} allowFullScreen></iframe>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* PDFs */}
        <section id="pdfs" className="mb-5">
          <h2 className="mb-3 text-danger"><FaFilePdf /> PDFs</h2>
          <Row xs={1} md={2} className="g-4">
            {initialPDFs.map((pdf, idx) => (
              <Col key={idx}>
                <Card className="shadow-sm h-100 text-center p-3">
                  <Card.Body>
                    <Card.Title>{pdf.title}</Card.Title>
                    <Button variant="danger" href={pdf.url} target="_blank">Abrir PDF</Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        {/* Orientações */}
        <section id="orientacoes" className="mb-5">
          <h2 className="mb-3 text-success"><FaLightbulb /> Orientações</h2>
          <Card className="shadow-sm p-4" style={{ background: "linear-gradient(135deg, #e0f7fa, #ffffff)" }}>
            <ul className="mb-0 fs-5">
              <li>Estude em blocos de 25 minutos (Técnica Pomodoro).</li>
              <li>Revise flashcards diariamente.</li>
              <li>Assista aos vídeos e leia PDFs como complemento.</li>
              <li>Faça anotações e resumos para fixação.</li>
              <li>Mantenha um ambiente silencioso e organizado.</li>
            </ul>
          </Card>
        </section>
      </Container>

      <footer className="text-center py-4 text-muted">
        &copy; 2026 Portal de Estudos Focados
      </footer>
    </div>
  );
}

export default Home;