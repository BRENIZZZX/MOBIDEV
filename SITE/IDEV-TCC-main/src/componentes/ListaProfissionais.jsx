import { useState, useEffect } from 'react'

const ListaProfissionais = ({ filtros }) => {
  const [profissionais, setProfissionais] = useState([])
  const [profissionaisFiltrados, setProfissionaisFiltrados] = useState([])

  // Mock data expandido
  const mockProfissionais = [
    {
      id: 1,
      nome: 'João Silva',
      categoria: 'Desenvolvimento Web',
      foto: '/src/assets/imagens/gato-de-terno-suit-cat.png',
      localizacao: 'SP',
      experiencia: 'senior',
      precoHora: 120,
      tecnologias: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
      avaliacao: 4.9,
      projetos: 45,
      disponivel: true
    },
    {
      id: 2,
      nome: 'Maria Santos',
      categoria: 'Desenvolvimento Web',
      foto: '/src/assets/imagens/gato-de-terno-suit-cat.png',
      localizacao: 'RJ',
      experiencia: 'pleno',
      precoHora: 85,
      tecnologias: ['React', 'Vue.js', 'JavaScript', 'CSS'],
      avaliacao: 4.7,
      projetos: 32,
      disponivel: true
    },
    {
      id: 3,
      nome: 'Carlos Mendes',
      categoria: 'DevOps',
      foto: '/src/assets/imagens/gato-de-terno-suit-cat.png',
      localizacao: 'remoto',
      experiencia: 'senior',
      precoHora: 150,
      tecnologias: ['AWS', 'Docker', 'Kubernetes', 'Python'],
      avaliacao: 4.8,
      projetos: 28,
      disponivel: false
    },
    {
      id: 4,
      nome: 'Ana Costa',
      categoria: 'Mobile',
      foto: '/src/assets/imagens/gato-de-terno-suit-cat.png',
      localizacao: 'MG',
      experiencia: 'pleno',
      precoHora: 95,
      tecnologias: ['Kotlin', 'Java', 'Android SDK', 'Firebase'],
      avaliacao: 4.6,
      projetos: 22,
      disponivel: true
    },
    {
      id: 5,
      nome: 'Pedro Rocha',
      categoria: 'Testes',
      foto: '/src/assets/imagens/gato-de-terno-suit-cat.png',
      localizacao: 'RS',
      experiencia: 'senior',
      precoHora: 130,
      tecnologias: ['Python', 'TensorFlow', 'Pandas', 'SQL'],
      avaliacao: 4.9,
      projetos: 18,
      disponivel: true
    },
    {
      id: 6,
      nome: 'Lucia Ferreira',
      categoria: 'Desenvolvimento Web',
      foto: '/src/assets/imagens/gato-de-terno-suit-cat.png',
      localizacao: 'SP',
      experiencia: 'pleno',
      precoHora: 75,
      tecnologias: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping'],
      avaliacao: 4.8,
      projetos: 35,
      disponivel: true
    }
  ]

  useEffect(() => {
    setProfissionais(mockProfissionais)
    setProfissionaisFiltrados(mockProfissionais)
  }, [])

  useEffect(() => {
    let resultado = profissionais

    if (filtros.categoria) {
      resultado = resultado.filter(p => p.categoria === filtros.categoria)
    }

    if (filtros.localizacao) {
      resultado = resultado.filter(p => p.localizacao === filtros.localizacao)
    }

    if (filtros.experiencia) {
      resultado = resultado.filter(p => p.experiencia === filtros.experiencia)
    }

    if (filtros.preco) {
      const [min, max] = filtros.preco.split('-').map(p => p.replace('+', ''))
      resultado = resultado.filter(p => {
        if (filtros.preco === '150+') return p.precoHora >= 150
        return p.precoHora >= parseInt(min) && p.precoHora <= parseInt(max)
      })
    }

    if (filtros.tecnologias.length > 0) {
      resultado = resultado.filter(p => 
        filtros.tecnologias.some(tech => p.tecnologias.includes(tech))
      )
    }

    setProfissionaisFiltrados(resultado)
  }, [filtros, profissionais])

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
      gap: '1.5rem'
    }}>
      {profissionaisFiltrados.map(profissional => (
        <div key={profissional.id} style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb',
          transition: 'transform 0.2s, box-shadow 0.2s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)'
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 0, 0, 0.15)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)'
        }}
        >
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
            <img 
              src={profissional.foto} 
              alt={profissional.nome}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                marginRight: '1rem',
                objectFit: 'cover'
              }}
            />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 0.25rem 0', color: '#111827' }}>
                {profissional.nome}
              </h3>
              <p style={{ margin: 0, color: '#6b7280', fontSize: '0.9rem' }}>
                {profissional.categoria}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', marginTop: '0.25rem' }}>
                <span style={{ color: '#f59e0b', marginRight: '0.25rem' }}>★</span>
                <span style={{ fontSize: '0.9rem', color: '#374151' }}>
                  {profissional.avaliacao} ({profissional.projetos} projetos)
                </span>
              </div>
            </div>
            <div style={{
              padding: '0.25rem 0.75rem',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: '500',
              background: profissional.disponivel ? '#dcfce7' : '#fee2e2',
              color: profissional.disponivel ? '#166534' : '#dc2626'
            }}>
              {profissional.disponivel ? 'Disponível' : 'Ocupado'}
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Localização:</span>
              <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: '500' }}>
                {profissional.localizacao === 'remoto' ? 'Remoto' : profissional.localizacao}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>Preço/hora:</span>
              <span style={{ fontSize: '0.9rem', color: '#374151', fontWeight: '500' }}>
                R$ {profissional.precoHora}
              </span>
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <p style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem' }}>
              Tecnologias:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}>
              {profissional.tecnologias.slice(0, 4).map(tech => (
                <span key={tech} style={{
                  padding: '0.25rem 0.5rem',
                  background: '#f3f4f6',
                  color: '#374151',
                  borderRadius: '12px',
                  fontSize: '0.7rem',
                  fontWeight: '500'
                }}>
                  {tech}
                </span>
              ))}
              {profissional.tecnologias.length > 4 && (
                <span style={{
                  padding: '0.25rem 0.5rem',
                  background: '#e5e7eb',
                  color: '#6b7280',
                  borderRadius: '12px',
                  fontSize: '0.7rem'
                }}>
                  +{profissional.tecnologias.length - 4}
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button style={{
              flex: 1,
              padding: '0.75rem',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Ver Perfil
            </button>
            <button style={{
              flex: 1,
              padding: '0.75rem',
              background: 'transparent',
              color: '#3b82f6',
              border: '1px solid #3b82f6',
              borderRadius: '6px',
              fontSize: '0.9rem',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Contatar
            </button>
          </div>
        </div>
      ))}
      
      {profissionaisFiltrados.length === 0 && (
        <div style={{
          gridColumn: '1 / -1',
          textAlign: 'center',
          padding: '3rem',
          color: '#6b7280'
        }}>
          <p>Nenhum profissional encontrado com os filtros selecionados.</p>
        </div>
      )}
    </div>
  )
}

export default ListaProfissionais