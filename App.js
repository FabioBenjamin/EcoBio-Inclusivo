import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView
} from 'react-native';
import * as Speech from 'expo-speech';

export default function App() {
  // Confirmação de execução do motor Hermes no terminal
  useEffect(() => {
    const isHermes = () => !!global.HermesInternal;
    console.log("⚡ [SISTEMA] O motor Hermes está ativo?", isHermes());
  }, []);

  // Estados Nativos da Aplicação
  const [currentScreen, setCurrentScreen] = useState('login'); // login | register | focus | series | exercise
  const [calmMode, setCalmMode] = useState(false);
  const [selectedFocus, setSelectedFocus] = useState('🌳 Ecossistemas Locais');
  
  // Dados do Usuário
  const [user, setUser] = useState('');
  const [password, setPassword] = useState('');

  // Estado do Exercício
  const [feedback, setFeedback] = useState(null);

  // Recurso de Acessibilidade: Leitor de Voz Protegido contra Exceções
  const speakText = (text) => {
    try {
      Speech.speak(text, { language: 'pt-BR' });
    } catch (error) {
      console.log("Erro no módulo de voz:", error);
    }
  };

  // Cores Dinâmicas (Modo Calmaria vs Padrão - Foco em tons naturais/sustentáveis)
  const theme = {
    bg: calmMode ? '#E2E8F0' : '#F0FDF4',
    cardBg: calmMode ? '#F1F5F9' : '#FFFFFF',
    primaryGreen: calmMode ? '#334155' : '#065F46',
    accentGreen: calmMode ? '#059669' : '#10B981',
    textDark: '#0F172A',
    textMuted: '#64748B',
    border: calmMode ? '#94A3B8' : '#D1FAE5',
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      
      {/* HEADER FIXO DE ACESSIBILIDADE */}
      <View style={[styles.header, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
        <TouchableOpacity
          style={styles.headerBtn}
          onPress={() => speakText("Modo de acessibilidade com leitura de voz ativado.")}
        >
          <Text style={styles.headerBtnText}>🔊 OUVIIR</Text>
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: theme.primaryGreen }]}>EcoBio Inclusivo</Text>

        <TouchableOpacity
          style={[styles.headerBtn, calmMode && { backgroundColor: '#CBD5E1' }]}
          onPress={() => {
            setCalmMode(!calmMode);
            speakText(calmMode ? "Modo padrão ativado" : "Modo calmaria ativado");
          }}
        >
          <Text style={styles.headerBtnText}>🧘 Calmaria</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>

        {/* TELA 1: ACESSO SIMPLIFICADO */}
        {currentScreen === 'login' && (
          <View style={styles.screenBox}>
            <Text style={[styles.title, { color: theme.primaryGreen }]}>Acesso Ambiental</Text>
            <Text style={styles.subtitle}>Digite seu nome e senha para começar a jornada ecológica</Text>

            <Text style={styles.label}>NOME OU APELIDO</Text>
            <TextInput
              style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]}
              placeholder="Ex: EcoAluno"
              value={user}
              onChangeText={setUser}
            />

            <Text style={styles.label}>SENHA</Text>
            <TextInput
              style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]}
              placeholder="••••••••"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              style={[styles.btnPrimary, { backgroundColor: theme.accentGreen }]}
              onPress={() => {
                speakText("Bem-vindo! Escolha seu eixo temático ambiental.");
                setCurrentScreen('focus');
              }}
            >
              <Text style={styles.btnPrimaryText}>ENTRAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkBtn}>
              <Text style={{ color: theme.primaryGreen, fontWeight: '500' }}>Esqueceu a senha?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.btnSecondary, { borderColor: theme.primaryGreen }]}
              onPress={() => setCurrentScreen('register')}
            >
              <Text style={[styles.btnSecondaryText, { color: theme.primaryGreen }]}>Criar Nova Conta</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* TELA 1.1: CADASTRO */}
        {currentScreen === 'register' && (
          <View style={styles.screenBox}>
            <Text style={[styles.title, { color: theme.primaryGreen }]}>Criar Nova Conta</Text>
            <Text style={styles.subtitle}>Preencha os dados simples abaixo</Text>

            <Text style={styles.label}>NOME OU APELIDO</Text>
            <TextInput style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]} placeholder="Seu apelido" />

            <Text style={styles.label}>CRIE UMA SENHA</Text>
            <TextInput style={[styles.input, { borderColor: theme.border, backgroundColor: theme.cardBg }]} secureTextEntry placeholder="Sua senha" />

            <TouchableOpacity
              style={[styles.btnPrimary, { backgroundColor: theme.accentGreen }]}
              onPress={() => setCurrentScreen('focus')}
            >
              <Text style={styles.btnPrimaryText}>CADASTRAR E CONTINUAR</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.linkBtn} onPress={() => setCurrentScreen('login')}>
              <Text style={{ color: theme.primaryGreen, fontWeight: '500' }}>Voltar para o Login</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* TELA 2: MAPEAMENTO DE EIXOS SOCIOAMBIENTAIS */}
        {currentScreen === 'focus' && (
          <View style={styles.screenBox}>
            <Text style={[styles.title, { color: theme.primaryGreen }]}>Qual é o seu foco ambiental?</Text>
            <Text style={styles.subtitle}>Escolha um tema para adaptar os desafios de Biologia:</Text>

            <View style={styles.grid}>
              {[
                { label: '🌳 Ecossistemas', desc: 'Biodiversidade e Biomas' },
                { label: '♻️ Reciclagem', desc: 'Resíduos e Sustentabilidade' },
                { label: '💧 Água e Clima', desc: 'Recursos Hídricos e Efeito Estufa' },
                { label: '🐾 Fauna Urbana', desc: 'Conservação e Animais Sinantrópicos' }
              ].map((item) => (
                <TouchableOpacity
                  key={item.label}
                  style={[
                    styles.focusCard,
                    { backgroundColor: theme.cardBg, borderColor: theme.border },
                    selectedFocus === item.label && { borderColor: theme.accentGreen, borderWidth: 3 }
                  ]}
                  onPress={() => {
                    setSelectedFocus(item.label);
                    speakText("Tema selecionado: " + item.label);
                  }}
                >
                  <Text style={styles.focusTitle}>{item.label}</Text>
                  <Text style={styles.focusDesc}>{item.desc}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.btnPrimary, { backgroundColor: theme.accentGreen, marginTop: 15 }]}
              onPress={() => {
                speakText("Tema confirmado. Escolha a série do Ensino Médio.");
                setCurrentScreen('series');
              }}
            >
              <Text style={styles.btnPrimaryText}>CONFIRMAR TEMA</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* TELA 3: SÉRIES MATRIZ SEDUC-SP (BIOLOGIA) */}
        {currentScreen === 'series' && (
          <View style={styles.screenBox}>
            <View style={styles.bannerTema}>
              <Text style={styles.bannerTemaText}>Tema Ativo: {selectedFocus}</Text>
            </View>

            <Text style={[styles.title, { color: theme.primaryGreen, marginVertical: 10 }]}>Escolha a Série</Text>

            <TouchableOpacity
              style={[styles.serieCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}
              onPress={() => setCurrentScreen('exercise')}
            >
              <Text style={[styles.serieTitle, { color: theme.primaryGreen }]}>1ª Série do Ensino Médio</Text>
              <Text style={[styles.contextTag, { color: theme.accentGreen }]}>Contexto: {selectedFocus}</Text>
              <Text style={styles.bulletText}>• Citologia e Metabolismo Energético</Text>
              <Text style={styles.bulletText}>• Histologia e Fisiologia Humana</Text>
              <Text style={styles.bulletText}>• Introdução à Ecologia</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.serieCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.serieTitle, { color: theme.primaryGreen }]}>2ª Série do Ensino Médio</Text>
              <Text style={[styles.contextTag, { color: theme.accentGreen }]}>Contexto: {selectedFocus}</Text>
              <Text style={styles.bulletText}>• Microbiologia e Doenças Tropicais</Text>
              <Text style={styles.bulletText}>• Botânica e Anatomia Vegetal</Text>
              <Text style={styles.bulletText}>• Zoologia e Conservação de Espécies</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.serieCard, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={[styles.serieTitle, { color: theme.primaryGreen }]}>3ª Série do Ensino Médio</Text>
              <Text style={[styles.contextTag, { color: theme.accentGreen }]}>Contexto: {selectedFocus}</Text>
              <Text style={styles.bulletText}>• Genética Molecular e Hereditariedade</Text>
              <Text style={styles.bulletText}>• Evolução Biológica e Especiação</Text>
              <Text style={styles.bulletText}>• Impactos Ambientais e Sustentabilidade</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* TELA 4: EXERCÍCIO ADAPTADO DE EDUCAÇÃO AMBIENTAL */}
        {currentScreen === 'exercise' && (
          <View style={styles.screenBox}>
            <View style={styles.bannerTema}>
              <Text style={styles.bannerTemaText}>1ª Série • {selectedFocus}</Text>
            </View>

            <View style={[styles.exerciseBox, { backgroundColor: theme.cardBg, borderColor: theme.border }]}>
              <Text style={styles.enunciado}>
                {selectedFocus.includes('Reciclagem')
                  ? 'O descarte incorreto de plástico em rios afeta diretamente a cadeia alimentar aqu\". Qual organela celular vegetal e animal é diretamente responsável pela respiração e liberação de energia que pode ser comprometida pela poluição tóxica na água?'
                  : 'Em um ecossistema equilibrado, qual processo realizado pelos produtores (plantas e algas) retira gás carbônico da atmosfera e libera oxigênio, sendo fundamental para mitigar o efeito estufa?'}
              </Text>

              <TouchableOpacity
                style={styles.optionBtn}
                onPress={() => {
                  setFeedback('success');
                  speakText("Parabéns! A resposta está correta.");
                }}
              >
                <Text style={styles.optionBtnText}>
                  {selectedFocus.includes('Reciclagem')
                    ? '( A ) Mitocôndria (responsável pela respiração celular)'
                    : '( A ) Fotossíntese (transforma CO2 em oxigênio e biomassa)'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.optionBtn}
                onPress={() => {
                  setFeedback('hint');
                  speakText("Dica: Pense no processo que utiliza a luz solar para gerar energia e purificar o ar.");
                }}
              >
                <Text style={styles.optionBtnText}>
                  {selectedFocus.includes('Reciclagem')
                    ? '( B ) Ribossomo'
                    : '( B ) Fermentação alcoólica'}
                </Text>
              </TouchableOpacity>

              {feedback === 'success' && (
                <View style={[styles.feedbackBox, { backgroundColor: '#ECFDF5' }]}>
                  <Text style={{ color: '#065F46', fontWeight: 'bold' }}>
                    🎉 Parabéns! Resposta correta, alinhada à preservação ambiental.
                  </Text>
                </View>
              )}

              {feedback === 'hint' && (
                <View style={[styles.feedbackBox, { backgroundColor: '#FFFBEB' }]}>
                  <Text style={{ color: '#92400E', fontWeight: 'bold' }}>
                    💡 Dica: Lembre-se de como os seres clorofilados ajudam a equilibrar o clima do planeta!
                  </Text>
                </View>
              )}
            </View>

            <TouchableOpacity
              style={[styles.btnSecondary, { borderColor: theme.primaryGreen, marginTop: 15 }]}
              onPress={() => {
                setFeedback(null);
                setCurrentScreen('series');
              }}
            >
              <Text style={[styles.btnSecondaryText, { color: theme.primaryGreen }]}>← Voltar para as Séries</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  headerTitle: { fontSize: 15, fontWeight: '700', letterSpacing: -0.3 },
  headerBtn: { backgroundColor: '#F1F5F9', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  headerBtnText: { fontSize: 13, fontWeight: '600' },
  scrollContent: { padding: 20, alignItems: 'center' },
  screenBox: { width: '100%', maxWidth: 410 },
  title: { fontSize: 22, fontWeight: '700', textAlign: 'center', marginBottom: 4, letterSpacing: -0.5 },
  subtitle: { fontSize: 14, color: '#64748B', textAlign: 'center', marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '600', color: '#64748B', marginTop: 10, marginBottom: 4, letterSpacing: 0.5 },
  input: { width: '100%', height: 50, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 15 },
  btnPrimary: { height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 16 },
  btnPrimaryText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  btnSecondary: { height: 48, borderRadius: 12, borderWidth: 1, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  btnSecondaryText: { fontSize: 15, fontWeight: '600' },
  linkBtn: { alignItems: 'center', paddingVertical: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10 },
  focusCard: { width: '48%', padding: 16, borderRadius: 18, borderWidth: 1, alignItems: 'center' },
  focusTitle: { fontSize: 15, fontWeight: '600', marginBottom: 4 },
  focusDesc: { fontSize: 12, color: '#64748B', textAlign: 'center' },
  bannerTema: { backgroundColor: '#DCFCE7', borderRadius: 12, padding: 10, alignItems: 'center' },
  bannerTemaText: { color: '#065F46', fontWeight: '600', fontSize: 13 },
  serieCard: { borderWidth: 1, borderRadius: 18, padding: 16, marginBottom: 12 },
  serieTitle: { fontSize: 16, fontWeight: '700' },
  contextTag: { fontSize: 12, fontWeight: '600', marginVertical: 4 },
  bulletText: { fontSize: 13, color: '#64748B', lineHeight: 20 },
  exerciseBox: { borderWidth: 1, borderRadius: 18, padding: 18, marginTop: 10 },
  enunciado: { fontSize: 15, fontWeight: '600', lineHeight: 22, marginBottom: 16 },
  optionBtn: { minHeight: 48, backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#D1FAE5', borderRadius: 12, padding: 14, justifyContent: 'center', marginBottom: 10 },
  optionBtnText: { fontSize: 15, fontWeight: '500', color: '#0F172A' },
  feedbackBox: { padding: 14, borderRadius: 12, marginTop: 10 },
});