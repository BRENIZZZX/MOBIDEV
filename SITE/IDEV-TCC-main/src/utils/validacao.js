export const validarSenha = (senha) => {
  const temCaracterEspecial = /[!@#$%^&*(),.?":{}|<>]/.test(senha)
  const temMinimo8Chars = senha.length >= 8
  
  if (!temMinimo8Chars) {
    return { valida: false, erro: 'Senha deve ter pelo menos 8 caracteres' }
  }
  
  if (!temCaracterEspecial) {
    return { valida: false, erro: 'Senha deve conter pelo menos um caractere especial (!@#$%^&*(),.?":{}|<>)' }
  }
  
  return { valida: true, erro: null }
}