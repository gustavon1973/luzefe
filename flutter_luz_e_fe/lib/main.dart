import 'package:flutter/material.dart';

void main() {
  runApp(const LuzEFeApp());
}

class LuzEFeApp extends StatelessWidget {
  const LuzEFeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Luz e Fé',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF6750A4),
          brightness: Brightness.dark,
          primary: const Color(0xFFD0BCFF),
          secondary: const Color(0xFFCCC2DC),
          tertiary: const Color(0xFFEFB8C8),
          surface: const Color(0xFF1C1B1F),
          background: const Color(0xFF1C1B1F),
          onPrimary: const Color(0xFF381E72),
          onSecondary: const Color(0xFF332D41),
          onTertiary: const Color(0xFF492532),
          onSurface: const Color(0xFFE6E1E5),
          onBackground: const Color(0xFFE6E1E5),
        ),
        useMaterial3: true,
        fontFamily: 'Manrope',
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _selectedIndex = 0;

  final List<Widget> _screens = [
    const HomeScreen(),
    const LiturgyScreen(),
    const PrayersScreen(),
    const SaintsScreen(),
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _selectedIndex,
        children: _screens,
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        onDestinationSelected: (index) => setState(() => _selectedIndex = index),
        backgroundColor: const Color(0xFF1C1B1F).withOpacity(0.95),
        indicatorColor: const Color(0xFF6750A4).withOpacity(0.3),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home),
            label: 'Início',
          ),
          NavigationDestination(
            icon: Icon(Icons.menu_book_outlined),
            selectedIcon: Icon(Icons.menu_book),
            label: 'Liturgia',
          ),
          NavigationDestination(
            icon: Icon(Icons.self_improvement_outlined),
            selectedIcon: Icon(Icons.self_improvement),
            label: 'Orações',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline),
            selectedIcon: Icon(Icons.person),
            label: 'Santos',
          ),
        ],
      ),
    );
  }
}

// HOME SCREEN
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  String _getFormattedDate(DateTime date) {
    final diasSemana = [
      'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira',
      'Sexta-feira', 'Sábado', 'Domingo'
    ];
    final meses = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];

    return '${diasSemana[date.weekday - 1]}, ${date.day} de ${meses[date.month - 1]} de ${date.year}';
  }

  @override
  Widget build(BuildContext context) {
    final now = DateTime.now();

    return CustomScrollView(
      slivers: [
        SliverAppBar(
          floating: true,
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: Column(
            children: [
              Text(
                'Luz e Fé',
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                ),
              ),
              Text(
                'Santuário Digital',
                style: TextStyle(
                  fontSize: 9,
                  color: const Color(0xFFFCD34D),
                  letterSpacing: 2,
                ),
              ),
            ],
          ),
          centerTitle: true,
        ),

        SliverToBoxAdapter(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                // Hero Banner
                Container(
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      colors: [
                        const Color(0xFF1B5E20).withOpacity(0.6),
                        const Color(0xFF0D3D12).withOpacity(0.6),
                      ],
                    ),
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: Colors.green.withOpacity(0.3)),
                  ),
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                            decoration: BoxDecoration(
                              color: Colors.white.withOpacity(0.2),
                              borderRadius: BorderRadius.circular(20),
                            ),
                            child: const Text(
                              'Tempo Comum',
                              style: TextStyle(
                                color: Color(0xFFFEED5B),
                                fontSize: 10,
                                fontWeight: FontWeight.bold,
                                letterSpacing: 1,
                              ),
                            ),
                          ),
                          const SizedBox(width: 8),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                            decoration: BoxDecoration(
                              color: Colors.indigo.withOpacity(0.3),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: Colors.indigo.withOpacity(0.5)),
                            ),
                            child: const Text(
                              '✓',
                              style: TextStyle(
                                color: Colors.indigoAccent,
                                fontSize: 10,
                                fontWeight: FontWeight.bold,
                              ),
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      Text(
                        _getFormattedDate(now),
                        style: const TextStyle(
                          fontSize: 22,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        'Dia da Semana Litúrgica • Tempo de Graça',
                        style: TextStyle(
                          fontSize: 12,
                          color: Colors.white.withOpacity(0.8),
                        ),
                      ),
                    ],
                  ),
                ),

                const SizedBox(height: 20),

                // Santo do Dia Card
                _buildSaintCard(context),

                const SizedBox(height: 16),

                // Liturgia Card
                _buildLiturgyCard(context),

                const SizedBox(height: 16),

                // Rosary Button
                _buildRosaryButton(context),

                const SizedBox(height: 16),

                // Quote Card
                _buildQuoteCard(),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSaintCard(BuildContext context) {
    return GestureDetector(
      onTap: () => Navigator.pushNamed(context, '/saint-detail'),
      child: Container(
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.05),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'SANTO DE HOJE',
              style: TextStyle(
                fontSize: 10,
                fontWeight: FontWeight.bold,
                color: Color(0xFFFCD34D),
                letterSpacing: 1,
              ),
            ),
            const SizedBox(height: 12),
            Row(
              children: [
                Container(
                  width: 56,
                  height: 56,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: const Color(0xFFD0BCFF), width: 2),
                    image: const DecorationImage(
                      image: NetworkImage('https://lh3.googleusercontent.com/aida-public/AB6AXuC4TGuP71Bx2a8v-AKazWw1cZbsxEEcmejvqgjxaLo4GjFOW31PJAZRJelq1uTmmum0mMI_A-zyoHjKEvRrPwJ_ksgXOPMrYgu2tnqh22BGEBCEAI2KBg-cxgqUbVDZAYxsaNcI11dz8S0Ky5weticukVI_e1DRTaXgjwNz9D3Q8j-wzu97osgdLgt0ClB04Sxi_xIZrBe5pNOyhzjHmoNlvfI4PNf4Sdjn8GrJcr-V4yvoQTOIZCkEQK6aKUyHnQH-S8Q4gUSmwuyF'),
                      fit: BoxFit.cover,
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'São Frutuoso',
                        style: TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                      Text(
                        'Tarragona, Século III',
                        style: TextStyle(
                          fontSize: 12,
                          color: const Color(0xFFFCD34D),
                          fontStyle: FontStyle.italic,
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              'Primeiro bispo mártir de Tarragona. Julgado e queimado vivo na arena romana, orou continuamente pelos necessitados.',
              style: TextStyle(
                fontSize: 12,
                color: Colors.white.withOpacity(0.7),
              ),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 12),
            const Divider(color: Colors.white12),
            const SizedBox(height: 8),
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                const Text(
                  'Saber mais',
                  style: TextStyle(
                    fontSize: 10,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFFD0BCFF),
                    letterSpacing: 1,
                  ),
                ),
                const Icon(Icons.chevron_right, size: 16, color: Color(0xFFD0BCFF)),
              ],
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildLiturgyCard(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withOpacity(0.1)),
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'LITURGIA DE HOJE',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFD0BCFF),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 12),
          _buildReadingRow('Primeira Leitura', 'Jeremias 31, 7-9', 'I Leitura'),
          const SizedBox(height: 12),
          _buildReadingRow('Salmo Responsorial', 'Salmo 125 (126)', 'Salmo'),
          const SizedBox(height: 12),
          _buildReadingRow('Evangelho', 'Marcos 10, 46-52', 'Evangelho', isGospel: true),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            child: OutlinedButton(
              onPressed: () => Navigator.pushNamed(context, '/liturgy-detail'),
              style: OutlinedButton.styleFrom(
                foregroundColor: const Color(0xFFD0BCFF),
                side: BorderSide(color: Colors.white.withOpacity(0.1)),
              ),
              child: const Text('Ler Liturgia Completa'),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildReadingRow(String label, String text, String tag, {bool isGospel = false}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              label,
              style: TextStyle(
                fontSize: 11,
                color: Colors.white.withOpacity(0.5),
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              text,
              style: TextStyle(
                fontSize: 14,
                fontWeight: FontWeight.bold,
                color: isGospel ? Colors.red[300] : Colors.white,
              ),
            ),
          ],
        ),
        Text(
          tag,
          style: TextStyle(
            fontSize: 9,
            color: isGospel ? Colors.red[300]?.withOpacity(0.8) : Colors.white.withOpacity(0.4),
            fontWeight: FontWeight.bold,
            letterSpacing: 1,
          ),
        ),
      ],
    );
  }

  Widget _buildRosaryButton(BuildContext context) {
    return GestureDetector(
      onTap: () => Navigator.pushNamed(context, '/rosary'),
      child: Container(
        decoration: BoxDecoration(
          color: const Color(0xFFFFB300).withOpacity(0.1),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: const Color(0xFFFFB300).withOpacity(0.3)),
        ),
        padding: const EdgeInsets.all(20),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Row(
              children: [
                Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: const Color(0xFFFFB300).withOpacity(0.2),
                    border: Border.all(color: const Color(0xFFFFB300).withOpacity(0.2)),
                  ),
                  child: const Icon(
                    Icons.format_list_bulleted,
                    color: Color(0xFFFFCA28),
                  ),
                ),
                const SizedBox(width: 12),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'Rezar o Terço',
                      style: TextStyle(
                        fontSize: 18,
                        fontWeight: FontWeight.bold,
                        color: Color(0xFFFFECB3),
                      ),
                    ),
                    Text(
                      'Contemplação dos Mistérios',
                      style: TextStyle(
                        fontSize: 12,
                        color: const Color(0xFFFFECB3).withOpacity(0.7),
                      ),
                    ),
                  ],
                ),
              ],
            ),
            const Icon(Icons.chevron_right, color: Color(0xFFFFCA28)),
          ],
        ),
      ),
    );
  }

  Widget _buildQuoteCard() {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withOpacity(0.1)),
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          Container(
            width: 32,
            height: 32,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: const Color(0xFFD0BCFF).withOpacity(0.2),
            ),
            child: const Center(
              child: Text(
                '"',
                style: TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFFCCC2DC),
                ),
              ),
            ),
          ),
          const SizedBox(height: 12),
          const Text(
            '"A fé é o consolo do aflito na escuridão. Onde há amor e misericórdia, aí habita o Criador com todas as suas bem-aventuranças constantes de alegria no lar."',
            textAlign: TextAlign.center,
            style: TextStyle(
              fontSize: 14,
              color: Colors.white70,
              fontStyle: FontStyle.italic,
            ),
          ),
          const SizedBox(height: 16),
          const Text(
            'Santuário Luz e Fé',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFD0BCFF),
              letterSpacing: 1,
            ),
          ),
        ],
      ),
    );
  }
}

// LITURGY SCREEN
class LiturgyScreen extends StatelessWidget {
  const LiturgyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final liturgies = Data.liturgies.values.toList();

    return CustomScrollView(
      slivers: [
        SliverAppBar(
          floating: true,
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: const Text(
            'Liturgia Diária',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: Colors.white,
            ),
          ),
          centerTitle: true,
        ),
        SliverPadding(
          padding: const EdgeInsets.all(16),
          sliver: SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final liturgy = liturgies[index];
                return _buildLiturgyCard(context, liturgy);
              },
              childCount: liturgies.length,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildLiturgyCard(BuildContext context, Data.Liturgy liturgy) {
    return GestureDetector(
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => LiturgyDetailScreen(liturgy: liturgy),
        ),
      ),
      child: Container(
        margin: const EdgeInsets.only(bottom: 16),
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.05),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: Color(int.parse(liturgy.seasonColor.substring(1, 7), radix: 16) + 0xFF000000).withOpacity(0.3),
                borderRadius: BorderRadius.circular(20),
                border: Border.all(
                  color: Color(int.parse(liturgy.seasonColor.substring(1, 7), radix: 16) + 0xFF000000),
                  width: 1,
                ),
              ),
              child: Text(
                liturgy.season,
                style: const TextStyle(
                  fontSize: 10,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                  letterSpacing: 1,
                ),
              ),
            ),
            const SizedBox(height: 12),
            Text(
              liturgy.title,
              style: const TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 4),
            Text(
              liturgy.date,
              style: TextStyle(
                fontSize: 12,
                color: Colors.white.withOpacity(0.7),
              ),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                _buildReadingIndicator('I Leitura', liturgy.firstReading.reference),
                const SizedBox(width: 8),
                _buildReadingIndicator('Salmo', liturgy.psalm.reference),
                const SizedBox(width: 8),
                _buildReadingIndicator('Evangelho', liturgy.gospel.reference, isGospel: true),
              ],
            ),
            const SizedBox(height: 16),
            SizedBox(
              width: double.infinity,
              child: OutlinedButton(
                onPressed: () => Navigator.push(
                  context,
                  MaterialPageRoute(
                    builder: (context) => LiturgyDetailScreen(liturgy: liturgy),
                  ),
                ),
                style: OutlinedButton.styleFrom(
                  foregroundColor: const Color(0xFFD0BCFF),
                  side: BorderSide(color: Colors.white.withOpacity(0.1)),
                ),
                child: const Text('Ler Liturgia Completa'),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildReadingIndicator(String label, String reference, {bool isGospel = false}) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
        decoration: BoxDecoration(
          color: isGospel ? Colors.red.withOpacity(0.2) : Colors.white.withOpacity(0.05),
          borderRadius: BorderRadius.circular(8),
          border: Border.all(
            color: isGospel ? Colors.red.withOpacity(0.3) : Colors.white.withOpacity(0.1),
          ),
        ),
        child: Column(
          children: [
            Text(
              label,
              style: TextStyle(
                fontSize: 8,
                color: isGospel ? Colors.red[300] : Colors.white.withOpacity(0.5),
                fontWeight: FontWeight.bold,
              ),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 2),
            Text(
              reference.split(' ').take(3).join(' '),
              style: TextStyle(
                fontSize: 9,
                fontWeight: FontWeight.bold,
                color: isGospel ? Colors.red[300] : Colors.white,
              ),
              textAlign: TextAlign.center,
              overflow: TextOverflow.ellipsis,
            ),
          ],
        ),
      ),
    );
  }
}

// LITURGY DETAIL SCREEN
class LiturgyDetailScreen extends StatelessWidget {
  final Data.Liturgy liturgy;

  const LiturgyDetailScreen({super.key, required this.liturgy});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 200,
            floating: true,
            pinned: true,
            backgroundColor: Color(int.parse(liturgy.seasonColor.substring(1, 7), radix: 16) + 0xFF000000),
            flexibleSpace: FlexibleSpaceBar(
              background: Stack(
                fit: StackFit.expand,
                children: [
                  if (liturgy.meditationImage.isNotEmpty)
                    Image.network(
                      liturgy.meditationImage,
                      fit: BoxFit.cover,
                      errorBuilder: (_, __, ___) => Container(color: Colors.black26),
                    ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          Colors.transparent,
                          Colors.black.withOpacity(0.8),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
              title: Text(
                liturgy.season,
                style: const TextStyle(
                  fontSize: 14,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                ),
              ),
            ),
          ),
          SliverPadding(
            padding: const EdgeInsets.all(16),
            sliver: SliverList(
              delegate: SliverChildListDelegate([
                Text(
                  liturgy.title,
                  style: const TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  liturgy.date,
                  style: TextStyle(
                    fontSize: 14,
                    color: Colors.white.withOpacity(0.7),
                  ),
                ),
                const SizedBox(height: 24),
                _buildSection('Primeira Leitura', liturgy.firstReading.reference, liturgy.firstReading.text),
                const SizedBox(height: 24),
                _buildPsalm(liturgy.psalm),
                const SizedBox(height: 24),
                if (liturgy.secondReading != null) ...[
                  _buildSection('Segunda Leitura', liturgy.secondReading!.reference, liturgy.secondReading!.text),
                  const SizedBox(height: 24),
                ],
                if (liturgy.acclamation != null) ...[
                  _buildAcclamation(liturgy.acclamation!),
                  const SizedBox(height: 24),
                ],
                _buildSection('Evangelho', liturgy.gospel.reference, liturgy.gospel.text, isGospel: true),
                const SizedBox(height: 32),
              ]),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSection(String title, String reference, List<String> text, {bool isGospel = false}) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(
          color: isGospel ? Colors.red.withOpacity(0.3) : Colors.white.withOpacity(0.1),
        ),
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title.toUpperCase(),
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: isGospel ? Colors.red[300] : const Color(0xFFD0BCFF),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            reference,
            style: TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.bold,
              color: isGospel ? Colors.red[300] : Colors.white,
            ),
          ),
          const SizedBox(height: 16),
          ...text.map((paragraph) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Text(
              paragraph,
              style: TextStyle(
                fontSize: 14,
                height: 1.6,
                color: Colors.white.withOpacity(0.9),
              ),
            ),
          )),
        ],
      ),
    );
  }

  Widget _buildPsalm(Data.Psalm psalm) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.indigo.withOpacity(0.1),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.indigo.withOpacity(0.3)),
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'SALMO RESPONSORIAL',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFCCC2DC),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            psalm.reference,
            style: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.bold,
              color: Colors.white,
            ),
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.indigo.withOpacity(0.2),
              borderRadius: BorderRadius.circular(12),
            ),
            child: Text(
              psalm.response,
              style: const TextStyle(
                fontSize: 13,
                fontWeight: FontWeight.bold,
                color: Colors.white,
                fontStyle: FontStyle.italic,
              ),
              textAlign: TextAlign.center,
            ),
          ),
          const SizedBox(height: 16),
          ...psalm.verses.map((verse) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Text(
              verse,
              style: TextStyle(
                fontSize: 14,
                height: 1.6,
                color: Colors.white.withOpacity(0.9),
              ),
            ),
          )),
        ],
      ),
    );
  }

  Widget _buildAcclamation(Data.Acclamation acclamation) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.amber.withOpacity(0.1),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.amber.withOpacity(0.3)),
      ),
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'ACLAMAÇÃO AO EVANGELHO',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFFCD34D),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            acclamation.text,
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.bold,
              color: Color(0xFFFCD34D),
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 8),
          Text(
            acclamation.verse,
            style: TextStyle(
              fontSize: 14,
              color: Colors.white.withOpacity(0.9),
            ),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

// PRAYERS SCREEN
class PrayersScreen extends StatelessWidget {
  const PrayersScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final categories = Data.prayerCategories.values.toList();

    return CustomScrollView(
      slivers: [
        SliverAppBar(
          floating: true,
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: const Text(
            'Orações Católicas',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: Colors.white,
            ),
          ),
          centerTitle: true,
        ),
        SliverPadding(
          padding: const EdgeInsets.all(16),
          sliver: SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final category = categories[index];
                return _buildCategoryCard(context, category);
              },
              childCount: categories.length,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildCategoryCard(BuildContext context, Data.PrayerCategory category) {
    return Container(
      margin: const EdgeInsets.only(bottom: 20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Text(
                category.icon,
                style: const TextStyle(fontSize: 28),
              ),
              const SizedBox(width: 12),
              Text(
                category.name,
                style: const TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                  color: Colors.white,
                ),
              ),
            ],
          ),
          const SizedBox(height: 12),
          ...category.prayers.map((prayer) => _buildPrayerCard(context, prayer)),
        ],
      ),
    );
  }

  Widget _buildPrayerCard(BuildContext context, Data.Prayer prayer) {
    return GestureDetector(
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => PrayerDetailScreen(prayer: prayer),
        ),
      ),
      child: Container(
        margin: const EdgeInsets.only(bottom: 12),
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.05),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: const Color(0xFF6750A4).withOpacity(0.2),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(
                Icons.menu_book,
                color: const Color(0xFFD0BCFF),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    prayer.title,
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    prayer.category,
                    style: TextStyle(
                      fontSize: 12,
                      color: Colors.white.withOpacity(0.6),
                    ),
                  ),
                ],
              ),
            ),
            Icon(
              Icons.chevron_right,
              color: Colors.white.withOpacity(0.5),
            ),
          ],
        ),
      ),
    );
  }
}

class PrayerDetailScreen extends StatelessWidget {
  final Data.Prayer prayer;

  const PrayerDetailScreen({super.key, required this.prayer});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        backgroundColor: const Color(0xFF1C1B1F),
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.white),
          onPressed: () => Navigator.pop(context),
        ),
        title: Text(
          prayer.title,
          style: const TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.bold,
            color: Colors.white,
          ),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
              decoration: BoxDecoration(
                color: const Color(0xFF6750A4).withOpacity(0.2),
                borderRadius: BorderRadius.circular(20),
              ),
              child: Text(
                prayer.category,
                style: const TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFFD0BCFF),
                  letterSpacing: 1,
                ),
              ),
            ),
            const SizedBox(height: 24),
            Text(
              prayer.text,
              style: const TextStyle(
                fontSize: 18,
                height: 1.8,
                color: Colors.white,
              ),
            ),
            const SizedBox(height: 32),
            Center(
              child: Column(
                children: [
                  Icon(
                    Icons.self_improvement,
                    size: 48,
                    color: Colors.white.withOpacity(0.3),
                  ),
                  const SizedBox(height: 12),
                  Text(
                    'Amém',
                    style: TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      color: Colors.white.withOpacity(0.5),
                      fontStyle: FontStyle.italic,
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            Container(
              width: 48,
              height: 48,
              decoration: BoxDecoration(
                color: const Color(0xFF6750A4).withOpacity(0.2),
                borderRadius: BorderRadius.circular(12),
              ),
              child: Icon(
                prayer['icon'] as IconData,
                color: const Color(0xFFD0BCFF),
                size: 24,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    prayer['title'] as String,
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    prayer['category'] as String,
                    style: TextStyle(
                      fontSize: 12,
                      color: Colors.white.withOpacity(0.6),
                    ),
                  ),
                ],
              ),
            ),
            const Icon(
              Icons.chevron_right,
              color: Color(0xFFD0BCFF),
            ),
          ],
        ),
      ),
    );
  }
}

// PRAYER DETAIL SCREEN
class PrayerDetailScreen extends StatelessWidget {
  final Map<String, dynamic> prayer;

  const PrayerDetailScreen({super.key, required this.prayer});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(prayer['title'] as String),
        backgroundColor: Colors.transparent,
        elevation: 0,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(24),
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  colors: [
                    const Color(0xFF6750A4).withOpacity(0.3),
                    const Color(0xFF6750A4).withOpacity(0.1),
                  ],
                ),
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: const Color(0xFFD0BCFF).withOpacity(0.3)),
              ),
              child: Column(
                children: [
                  Icon(
                    prayer['icon'] as IconData,
                    size: 48,
                    color: const Color(0xFFD0BCFF),
                  ),
                  const SizedBox(height: 16),
                  Text(
                    prayer['title'] as String,
                    style: const TextStyle(
                      fontSize: 24,
                      fontWeight: FontWeight.bold,
                      color: Colors.white,
                    ),
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 8),
                  Text(
                    prayer['category'] as String,
                    style: TextStyle(
                      fontSize: 14,
                      color: Colors.white.withOpacity(0.7),
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 24),
            Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: Colors.white.withOpacity(0.05),
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: Colors.white.withOpacity(0.1)),
              ),
              child: Text(
                prayer['text'] as String,
                style: TextStyle(
                  fontSize: 16,
                  height: 1.8,
                  color: Colors.white.withOpacity(0.9),
                ),
              ),
            ),
            const SizedBox(height: 24),
            Center(
              child: Text(
                'Amém',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.bold,
                  color: const Color(0xFFD0BCFF),
                  fontStyle: FontStyle.italic,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// SAINTS SCREEN
class SaintsScreen extends StatelessWidget {
  const SaintsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final saints = Data.saints.values.toList();

    return CustomScrollView(
      slivers: [
        SliverAppBar(
          floating: true,
          backgroundColor: Colors.transparent,
          elevation: 0,
          title: const Text(
            'Santos do Dia',
            style: TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.bold,
              color: Colors.white,
            ),
          ),
          centerTitle: true,
        ),
        SliverPadding(
          padding: const EdgeInsets.all(16),
          sliver: SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) {
                final saint = saints[index];
                return _buildSaintCard(context, saint);
              },
              childCount: saints.length,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSaintCard(BuildContext context, Data.Saint saint) {
    return GestureDetector(
      onTap: () => Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => SaintDetailScreen(saint: saint),
        ),
      ),
      child: Container(
        margin: const EdgeInsets.only(bottom: 16),
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.05),
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: Colors.white.withOpacity(0.1)),
        ),
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Container(
                  width: 72,
                  height: 72,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: const Color(0xFFD0BCFF), width: 2),
                    image: DecorationImage(
                      image: NetworkImage(saint.image),
                      fit: BoxFit.cover,
                      onError: (_) => const AssetImage('assets/images/saint_placeholder.png') as ImageProvider,
                    ),
                  ),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        saint.name,
                        style: const TextStyle(
                          fontSize: 18,
                          fontWeight: FontWeight.bold,
                          color: Colors.white,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        saint.title,
                        style: TextStyle(
                          fontSize: 12,
                          color: const Color(0xFFFCD34D),
                          fontStyle: FontStyle.italic,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        saint.dateStr,
                        style: TextStyle(
                          fontSize: 11,
                          color: Colors.white.withOpacity(0.6),
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
            const SizedBox(height: 16),
            Text(
              saint.biography.join(' '),
              style: TextStyle(
                fontSize: 13,
                height: 1.5,
                color: Colors.white.withOpacity(0.8),
              ),
              maxLines: 3,
              overflow: TextOverflow.ellipsis,
            ),
            const SizedBox(height: 16),
            const Divider(color: Colors.white12),
            const SizedBox(height: 8),
            Row(
              mainAxisAlignment: MainAxisAlignment.end,
              children: [
                const Text(
                  'Ver biografia completa',
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.bold,
                    color: Color(0xFFD0BCFF),
                    letterSpacing: 1,
                  ),
                ),
                const Icon(Icons.chevron_right, size: 18, color: Color(0xFFD0BCFF)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

// SAINT DETAIL SCREEN
class SaintDetailScreen extends StatelessWidget {
  final Data.Saint saint;

  const SaintDetailScreen({super.key, required this.saint});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: CustomScrollView(
        slivers: [
          SliverAppBar(
            expandedHeight: 250,
            floating: true,
            pinned: true,
            backgroundColor: const Color(0xFF6750A4),
            flexibleSpace: FlexibleSpaceBar(
              background: Stack(
                fit: StackFit.expand,
                children: [
                  Image.network(
                    saint.image,
                    fit: BoxFit.cover,
                    errorBuilder: (_, __, ___) => Container(
                      color: const Color(0xFF6750A4),
                      child: const Icon(Icons.person, size: 80, color: Colors.white24),
                    ),
                  ),
                  Container(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          Colors.transparent,
                          Colors.black.withOpacity(0.9),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          SliverPadding(
            padding: const EdgeInsets.all(16),
            sliver: SliverList(
              delegate: SliverChildListDelegate([
                Text(
                  saint.name,
                  style: const TextStyle(
                    fontSize: 28,
                    fontWeight: FontWeight.bold,
                    color: Colors.white,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  saint.title,
                  style: const TextStyle(
                    fontSize: 16,
                    color: Color(0xFFFCD34D),
                    fontStyle: FontStyle.italic,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  saint.dateStr,
                  style: TextStyle(
                    fontSize: 13,
                    color: Colors.white.withOpacity(0.7),
                  ),
                ),
                const SizedBox(height: 24),
                _buildSection('Biografia', saint.biography.join('\n\n')),
                const SizedBox(height: 24),
                _buildQuoteCard(saint.quote),
                const SizedBox(height: 24),
                _buildMeditationCard(saint),
                const SizedBox(height: 24),
                _buildReflectionCard(saint),
                const SizedBox(height: 32),
              ]),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSection(String title, String content) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withOpacity(0.1)),
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title.toUpperCase(),
            style: const TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFD0BCFF),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            content,
            style: TextStyle(
              fontSize: 15,
              height: 1.7,
              color: Colors.white.withOpacity(0.9),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildQuoteCard(String quote) {
    return Container(
      decoration: BoxDecoration(
        gradient: LinearGradient(
          colors: [
            const Color(0xFFFCD34D).withOpacity(0.2),
            const Color(0xFFFCD34D).withOpacity(0.05),
          ],
        ),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: const Color(0xFFFCD34D).withOpacity(0.3)),
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        children: [
          const Text(
            '"',
            style: TextStyle(
              fontSize: 48,
              color: Color(0xFFFCD34D),
              height: 0.8,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            quote.replaceAll('"', ''),
            style: const TextStyle(
              fontSize: 15,
              height: 1.6,
              color: Colors.white,
              fontStyle: FontStyle.italic,
            ),
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }

  Widget _buildMeditationCard(Data.Saint saint) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.indigo.withOpacity(0.1),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.indigo.withOpacity(0.3)),
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'MEDITAÇÃO',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFCCC2DC),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            saint.meditationTitle,
            style: const TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.bold,
              color: Colors.white,
            ),
          ),
          const SizedBox(height: 8),
          Text(
            saint.meditationRef,
            style: TextStyle(
              fontSize: 12,
              color: Colors.white.withOpacity(0.7),
            ),
          ),
          const SizedBox(height: 16),
          ...saint.meditationText.map((text) => Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Text(
              text,
              style: TextStyle(
                fontSize: 14,
                height: 1.6,
                color: Colors.white.withOpacity(0.9),
              ),
            ),
          )),
        ],
      ),
    );
  }

  Widget _buildReflectionCard(Data.Saint saint) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white.withOpacity(0.05),
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: Colors.white.withOpacity(0.1)),
      ),
      padding: const EdgeInsets.all(20),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'REFLEXÃO',
            style: TextStyle(
              fontSize: 10,
              fontWeight: FontWeight.bold,
              color: Color(0xFFD0BCFF),
              letterSpacing: 1,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            saint.reflectionText,
            style: TextStyle(
              fontSize: 14,
              height: 1.7,
              color: Colors.white.withOpacity(0.9),
            ),
          ),
        ],
      ),
    );
  }
}
