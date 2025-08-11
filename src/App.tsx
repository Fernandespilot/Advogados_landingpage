
import './App.css';

function App() {
  return (
    <div className="site-wrapper">
      {/* Header */}
      <header className="header">
        <div className="logo">Pedro Fernandes <span>Advocacia</span></div>
        <nav className="nav">
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#areas">Áreas de Atuação</a>
          <a href="#diferenciais">Diferenciais</a>
          <a href="#contato">Contato</a>
          <a href="https://wa.me/SEUNUMERO?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta" className="btn-whatsapp" target="_blank" rel="noopener">Agende uma Consulta</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="inicio">
        <div className="hero-content">
          <h1>Compromisso com a Justiça, Excelência na Defesa dos Seus Direitos.</h1>
          <p>Pedro Fernandes, Advogado especialista em Direito Civil.</p>
          <div className="hero-actions">
            <a href="https://wa.me/SEUNUMERO?text=Olá,%20gostaria%20de%20agendar%20uma%20consulta" className="btn-primary" target="_blank" rel="noopener">Agendar Consulta</a>
            <a href="#areas" className="btn-secondary">Conheça as Áreas de Atuação</a>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section className="sobre" id="sobre">
        <div className="sobre-content">
          <img src="https://placehold.co/180x220?text=Foto+Profissional" alt="Pedro Fernandes" className="sobre-foto" />
          <div>
            <h2>Sobre</h2>
            <p>Advogado inscrito na OAB/UF 000000, formado pela Universidade X, com ampla experiência em Direito Civil, Consumidor, Família e Sucessões. Atuação pautada pela ética, transparência e compromisso com o cliente.</p>
            <div className="certificacoes">
              <span className="cert">OAB/UF 000000</span>
              <span className="cert">Especialista em Direito Civil</span>
            </div>
          </div>
        </div>
      </section>

      {/* Áreas de Atuação */}
      <section className="areas" id="areas">
        <h2>Áreas de Atuação</h2>
        <div className="areas-cards">
          <div className="area-card">
            <h3>Direito Civil</h3>
            <p>Contratos, responsabilidade civil, indenizações e mais.</p>
            <button>Saiba mais</button>
          </div>
          <div className="area-card">
            <h3>Direito do Consumidor</h3>
            <p>Defesa do consumidor, ações contra empresas, etc.</p>
            <button>Saiba mais</button>
          </div>
          <div className="area-card">
            <h3>Família e Sucessões</h3>
            <p>Divórcio, guarda, inventário, partilha de bens.</p>
            <button>Saiba mais</button>
          </div>
          <div className="area-card">
            <h3>Direito Trabalhista</h3>
            <p>Reclamações trabalhistas, rescisões, direitos do trabalhador.</p>
            <button>Saiba mais</button>
          </div>
          <div className="area-card">
            <h3>Direito Previdenciário</h3>
            <p>Aposentadorias, benefícios, revisões.</p>
            <button>Saiba mais</button>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="diferenciais" id="diferenciais">
        <h2>Diferenciais</h2>
        <ul>
          <li>Atendimento humanizado</li>
          <li>Respostas rápidas via WhatsApp</li>
          <li>Experiência em processos complexos</li>
          <li>Transparência em todas as etapas</li>
        </ul>
      </section>

      {/* Contato */}
      <section className="contato" id="contato">
        <h2>Contato</h2>
        <form className="contato-form">
          <input type="text" placeholder="Nome" required />
          <input type="email" placeholder="E-mail" required />
          <input type="tel" placeholder="Telefone / WhatsApp" required />
          <input type="text" placeholder="Assunto" />
          <textarea placeholder="Mensagem" required></textarea>
          <div className="contato-actions">
            <button type="submit" className="btn-primary">Enviar Mensagem</button>
            <a href="https://wa.me/SEUNUMERO?text=Olá,%20gostaria%20de%20falar%20com%20o%20advogado" className="btn-whatsapp" target="_blank" rel="noopener">Falar pelo WhatsApp</a>
          </div>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <strong>Pedro Fernandes Advocacia</strong><br />
          Tel: (00) 0000-0000 | WhatsApp: (00) 90000-0000<br />
          E-mail: contato@pedrofernandes.adv.br<br />
          Endereço: Rua Exemplo, 123, Centro, Cidade/UF
        </div>
        <div className="footer-links">
          <a href="#">Política de Privacidade</a>
          <a href="#">Termos de Uso</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a>
        </div>
        <div className="footer-oab">OAB/UF 000000</div>
      </footer>
    </div>
  );
}

export default App;
