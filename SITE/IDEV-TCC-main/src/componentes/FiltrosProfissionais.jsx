import { useState } from 'react'

const FiltrosProfissionais = ({ onFiltroChange }) => {
  const [filtros, setFiltros] = useState({
    categoria: '',
    localizacao: '',
    experiencia: '',
    preco: '',
    disponibilidade: '',
    tecnologias: []
  })

  const categorias = [
    'Desenvolvimento Web',
    'Mobile',
    'DevOps',
    'Testes'
  ]

  const tecnologias = [
    'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Node.js',
    'Python', 'Django', 'Flask', 'Java', 'Spring Boot', 'C#', '.NET',
    'PHP', 'Laravel', 'Ruby', 'Rails', 'Go', 'Rust', 'Swift', 'Kotlin',
    'Flutter', 'React Native', 'Ionic', 'AWS', 'Azure', 'Google Cloud',
    'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis',
    'GraphQL', 'REST API', 'Microservices', 'TensorFlow', 'PyTorch',
    'Blockchain', 'Solidity', 'Unity', 'Unreal Engine', 'Figma', 'Adobe XD'
  ]

  const handleFiltroChange = (campo, valor) => {
    const novosFiltros = { ...filtros, [campo]: valor }
    setFiltros(novosFiltros)
    onFiltroChange(novosFiltros)
  }

  const handleTecnologiaToggle = (tech) => {
    const novasTecnologias = filtros.tecnologias.includes(tech)
      ? filtros.tecnologias.filter(t => t !== tech)
      : [...filtros.tecnologias, tech]
    
    handleFiltroChange('tecnologias', novasTecnologias)
  }

  const limparFiltros = () => {
    const filtrosLimpos = {
      categoria: '',
      localizacao: '',
      experiencia: '',
      preco: '',
      disponibilidade: '',
      tecnologias: []
    }
    setFiltros(filtrosLimpos)
    onFiltroChange(filtrosLimpos)
  }

  return (
    <div style={{
      background: '#ffffff',
      borderRadius: '12px',
      padding: '1.5rem',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
      marginBottom: '2rem'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <h3 style={{ margin: 0, color: '#111827' }}>Filtros</h3>
        <button
          onClick={limparFiltros}
          style={{
            background: 'none',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            padding: '0.5rem 1rem',
            color: '#6b7280',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          Limpar
        </button>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
            Categoria
          </label>
          <select
            value={filtros.categoria}
            onChange={(e) => handleFiltroChange('categoria', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '0.9rem'
            }}
          >
            <option value="">Todas as categorias</option>
            {categorias.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
            Localização
          </label>
          <select
            value={filtros.localizacao}
            onChange={(e) => handleFiltroChange('localizacao', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '0.9rem'
            }}
          >
            <option value="">Qualquer localização</option>
            <option value="SP">São Paulo</option>
            <option value="RJ">Rio de Janeiro</option>
            <option value="MG">Minas Gerais</option>
            <option value="RS">Rio Grande do Sul</option>
            <option value="PR">Paraná</option>
            <option value="SC">Santa Catarina</option>
            <option value="BA">Bahia</option>
            <option value="GO">Goiás</option>
            <option value="PE">Pernambuco</option>
            <option value="CE">Ceará</option>
            <option value="remoto">Remoto</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
            Experiência
          </label>
          <select
            value={filtros.experiencia}
            onChange={(e) => handleFiltroChange('experiencia', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '0.9rem'
            }}
          >
            <option value="">Qualquer experiência</option>
            <option value="junior">Júnior (0-2 anos)</option>
            <option value="pleno">Pleno (2-5 anos)</option>
            <option value="senior">Sênior (5+ anos)</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
            Faixa de Preço/Hora
          </label>
          <select
            value={filtros.preco}
            onChange={(e) => handleFiltroChange('preco', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              fontSize: '0.9rem'
            }}
          >
            <option value="">Qualquer preço</option>
            <option value="0-50">R$ 0 - R$ 50/h</option>
            <option value="50-100">R$ 50 - R$ 100/h</option>
            <option value="100-150">R$ 100 - R$ 150/h</option>
            <option value="150+">R$ 150+/h</option>
          </select>
        </div>
      </div>

      <div>
        <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '500' }}>
          Tecnologias
        </label>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}>
          {tecnologias.map(tech => (
            <button
              key={tech}
              onClick={() => handleTecnologiaToggle(tech)}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '20px',
                background: filtros.tecnologias.includes(tech) ? '#3b82f6' : '#ffffff',
                color: filtros.tecnologias.includes(tech) ? '#ffffff' : '#374151',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: '500',
                transition: 'all 0.2s'
              }}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FiltrosProfissionais