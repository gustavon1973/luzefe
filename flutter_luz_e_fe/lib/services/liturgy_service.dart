import 'package:http/http.dart' as http;
import '../models/models.dart';

class LiturgyService {
  // URL da API de liturgia diária (exemplo: liturgiadodia.org ou similar)
  // Nota: APIs gratuitas podem mudar. Se esta falhar, usaremos um fallback.
  static const String _apiUrl = "https://www.liturgiadodia.com.br/api/hoje"; 

  Future<Liturgy?> getDailyLiturgy() async {
    try {
      // Tenta buscar de uma API pública (se disponível)
      // Como muitas APIs exigem autenticação ou não são públicas, 
      // implementaremos uma lógica de fallback com dados estáticos atualizados
      // ou web scraping via backend (recomendado para produção).
      
      final response = await http.get(Uri.parse(_apiUrl)).timeout(
        Duration(seconds: 5),
        onTimeout: () => http.Response('{"error": "timeout"}', 408),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return _parseLiturgyFromApi(data);
      } else {
        print("Falha ao buscar liturgia: ${response.statusCode}");
        return _getFallbackLiturgy();
      }
    } catch (e) {
      print("Erro na requisição de liturgia: $e");
      return _getFallbackLiturgy();
    }
  }

  Liturgy? _parseLiturgyFromApi(dynamic data) {
    // Implementar parser conforme estrutura da API real
    // Exemplo hipotético:
    /*
    return Liturgy(
      season: data['temporada'],
      title: data['titulo'],
      date: DateTime.parse(data['data']),
      firstReading: data['primeira_leitura'],
      psalm: data['salmo'],
      secondReading: data['segunda_leitura'],
      gospel: data['evangelho'],
    );
    */
    return null;
  }

  Liturgy _getFallbackLiturgy() {
    // Fallback: Retorna liturgia baseada no dia atual (lógica simplificada)
    // Em produção, isso viria de um banco de dados local ou API confiável
    final now = DateTime.now();
    final dayOfWeek = now.weekday; // 1=Segunda, 7=Domingo
    
    // Exemplo simples baseado no dia da semana (apenas para demonstração)
    // Para app real, usar ciclo litúrgico completo (Ano A, B, C)
    String season = "Tempo Comum";
    String title = "${_getDiaSemana(dayOfWeek)}-feira da ${now.day}ª semana";
    
    return Liturgy(
      season: season,
      title: title,
      date: now,
      firstReading: "Leitura do Livro de Gênesis (Exemplo - consulte liturgiadodia.com.br para o texto completo do dia)",
      psalm: "Salmo ${now.day} - 'O Senhor é meu pastor, nada me faltará.'",
      secondReading: dayOfWeek <= 5 ? "Leitura da Carta de São Paulo aos Coríntios (Texto completo no site oficial)" : null,
      gospel: "Evangelho de Jesus Cristo segundo São Mateus - Capítulo ${now.day}",
    );
  }

  String _getDiaSemana(int day) {
    const dias = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    return dias[day];
  }
  
  // Método para obter URL direta para WebView como alternativa
  String getWebViewUrl() {
    return "https://liturgiadodia.com.br/";
  }
}
