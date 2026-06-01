import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, StatusBar } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useColorScheme } from '@/hooks/use-color-scheme'

type Notificacao = {
  id: string
  icone: string
  titulo: string
  descricao: string
  tempo: string
  lida: boolean
}

const ICONE_PADRAO = 'https://ui-avatars.com/api/?background=3b82f6&color=fff&size=128&name='

export default function NotificacoesScreen() {
  const router = useRouter()
  const scheme = useColorScheme()
  const dark = scheme === 'dark'

  const { nome, foto, tipo, bio, email, localizacao } = useLocalSearchParams<{
    nome: string
    foto: string
    tipo: string
    bio: string
    email: string
    localizacao: string
  }>()

  const avatarUrl = foto || `${ICONE_PADRAO}${encodeURIComponent(nome || 'U')}`

  const notificacoes: Notificacao[] = [
    {
      id: '1',
      icone: '🔐',
      titulo: 'Bem-vindo de volta!',
      descricao: `Você entrou na sua conta como ${tipo === 'PROFISSIONAL' ? 'Profissional' : 'Empresa'}.`,
      tempo: 'Agora',
      lida: false,
    },
  ]

  const c = dark ? cores.dark : cores.light

  const renderItem = ({ item }: { item: Notificacao }) => (
    <View style={[styles.card, { backgroundColor: c.card }, !item.lida && styles.cardNaoLido]}>
      <View style={[styles.cardIcone, { backgroundColor: c.iconeBackground }]}>
        <Text style={styles.iconeEmoji}>{item.icone}</Text>
      </View>
      <View style={styles.cardConteudo}>
        <View style={styles.cardTopo}>
          <Text style={[styles.cardTitulo, { color: c.textoPrimario }]}>{item.titulo}</Text>
          <Text style={styles.cardTempo}>{item.tempo}</Text>
        </View>
        <Text style={[styles.cardDescricao, { color: c.textoSecundario }]}>{item.descricao}</Text>
      </View>
      {!item.lida && <View style={styles.bolinha} />}
    </View>
  )

  return (
    <View style={[styles.container, { backgroundColor: c.fundo }]}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} backgroundColor={c.fundo} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: c.fundo }]}>
        <Text style={[styles.headerTitulo, { color: c.textoPrimario }]}>Notificações</Text>
        <TouchableOpacity onPress={() => router.push({
          pathname: '/perfil',
          params: { nome, foto, tipo, bio, email, localizacao }
        })}>
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        </TouchableOpacity>
      </View>

      {/* Lista */}
      <FlatList
        data={notificacoes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.vazio}>
            <Text style={styles.vazioIcone}>🔔</Text>
            <Text style={[styles.vazioTexto, { color: c.textoSecundario }]}>Nenhuma notificação por aqui</Text>
          </View>
        }
      />
    </View>
  )
}

const cores = {
  light: {
    fundo: '#f0f2f5',
    card: '#ffffff',
    iconeBackground: '#f0f2f5',
    textoPrimario: '#111827',
    textoSecundario: '#6b7280',
  },
  dark: {
    fundo: '#0d0d0d',
    card: '#1a1a1a',
    iconeBackground: '#262626',
    textoPrimario: '#f9fafb',
    textoSecundario: '#9ca3af',
  },
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitulo: {
    fontSize: 28,
    fontFamily: 'Poppins_800ExtraBold',
    letterSpacing: -0.5,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3b82f6',
    borderWidth: 2,
    borderColor: '#3b82f6',
  },
  lista: {
    paddingHorizontal: 16,
    paddingBottom: 32,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardNaoLido: {
    borderLeftWidth: 3,
    borderLeftColor: '#3b82f6',
  },
  cardIcone: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconeEmoji: {
    fontSize: 22,
  },
  cardConteudo: {
    flex: 1,
  },
  cardTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  cardTitulo: {
    fontSize: 14,
    fontFamily: 'Poppins_700Bold',
    flex: 1,
    marginRight: 8,
  },
  cardTempo: {
    fontSize: 11,
    color: '#9ca3af',
    fontWeight: '500',
  },
  cardDescricao: {
    fontSize: 13,
    lineHeight: 18,
  },
  bolinha: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3b82f6',
    marginLeft: 10,
  },
  vazio: {
    alignItems: 'center',
    marginTop: 80,
    gap: 12,
  },
  vazioIcone: {
    fontSize: 48,
  },
  vazioTexto: {
    fontSize: 15,
    fontWeight: '500',
  },
})
