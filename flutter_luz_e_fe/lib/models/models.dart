class Liturgy {
  final String id;
  final String title;
  final String season;
  final String seasonColor;
  final String date;
  final Reading firstReading;
  final Psalm psalm;
  final Reading? secondReading;
  final Acclamation acclamation;
  final Gospel gospel;
  final String meditationImage;

  Liturgy({
    required this.id,
    required this.title,
    required this.season,
    required this.seasonColor,
    required this.date,
    required this.firstReading,
    required this.psalm,
    this.secondReading,
    required this.acclamation,
    required this.gospel,
    required this.meditationImage,
  });

  factory Liturgy.fromJson(Map<String, dynamic> json) {
    return Liturgy(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      season: json['season'] ?? '',
      seasonColor: json['seasonColor'] ?? '',
      date: json['date'] ?? '',
      firstReading: Reading.fromJson(json['firstReading']),
      psalm: Psalm.fromJson(json['psalm']),
      secondReading: json['secondReading'] != null
          ? Reading.fromJson(json['secondReading'])
          : null,
      acclamation: Acclamation.fromJson(json['acclamation']),
      gospel: Gospel.fromJson(json['gospel']),
      meditationImage: json['meditationImage'] ?? '',
    );
  }
}

class Reading {
  final String title;
  final List<String> text;
  final String reference;

  Reading({required this.title, required this.text, required this.reference});

  factory Reading.fromJson(Map<String, dynamic> json) {
    return Reading(
      title: json['title'] ?? '',
      text: List<String>.from(json['text'] ?? []),
      reference: json['reference'] ?? '',
    );
  }
}

class Psalm {
  final String reference;
  final String response;
  final List<String> verses;

  Psalm({required this.reference, required this.response, required this.verses});

  factory Psalm.fromJson(Map<String, dynamic> json) {
    return Psalm(
      reference: json['reference'] ?? '',
      response: json['response'] ?? '',
      verses: List<String>.from(json['verses'] ?? []),
    );
  }
}

class Acclamation {
  final String text;
  final String verse;

  Acclamation({required this.text, required this.verse});

  factory Acclamation.fromJson(Map<String, dynamic> json) {
    return Acclamation(
      text: json['text'] ?? '',
      verse: json['verse'] ?? '',
    );
  }
}

class Gospel {
  final String reference;
  final List<String> text;

  Gospel({required this.reference, required this.text});

  factory Gospel.fromJson(Map<String, dynamic> json) {
    return Gospel(
      reference: json['reference'] ?? '',
      text: List<String>.from(json['text'] ?? []),
    );
  }
}

class Saint {
  final String id;
  final String name;
  final String title;
  final String dateStr;
  final String image;
  final List<String> biography;
  final String quote;
  final String meditationTitle;
  final String meditationRef;
  final List<String> meditationText;
  final String reflectionText;

  Saint({
    required this.id,
    required this.name,
    required this.title,
    required this.dateStr,
    required this.image,
    required this.biography,
    required this.quote,
    required this.meditationTitle,
    required this.meditationRef,
    required this.meditationText,
    required this.reflectionText,
  });

  factory Saint.fromJson(Map<String, dynamic> json) {
    return Saint(
      id: json['id'] ?? '',
      name: json['name'] ?? '',
      title: json['title'] ?? '',
      dateStr: json['dateStr'] ?? '',
      image: json['image'] ?? '',
      biography: List<String>.from(json['biography'] ?? []),
      quote: json['quote'] ?? '',
      meditationTitle: json['meditationTitle'] ?? '',
      meditationRef: json['meditationRef'] ?? '',
      meditationText: List<String>.from(json['meditationText'] ?? []),
      reflectionText: json['reflectionText'] ?? '',
    );
  }
}

class RosaryMystery {
  final String id;
  final String title;
  final String days;
  final String icon;
  final String iconBg;
  final String iconText;
  final String intro;
  final List<RosaryStep> steps;

  RosaryMystery({
    required this.id,
    required this.title,
    required this.days,
    required this.icon,
    required this.iconBg,
    required this.iconText,
    required this.intro,
    required this.steps,
  });

  factory RosaryMystery.fromJson(Map<String, dynamic> json) {
    return RosaryMystery(
      id: json['id'] ?? '',
      title: json['title'] ?? '',
      days: json['days'] ?? '',
      icon: json['icon'] ?? '',
      iconBg: json['iconBg'] ?? '',
      iconText: json['iconText'] ?? '',
      intro: json['intro'] ?? '',
      steps: (json['steps'] as List?)
              ?.map((s) => RosaryStep.fromJson(s))
              .toList() ??
          [],
    );
  }
}

class RosaryStep {
  final String number;
  final String title;
  final String scripture;
  final String fruit;
  final String meditation;
  final String image;

  RosaryStep({
    required this.number,
    required this.title,
    required this.scripture,
    required this.fruit,
    required this.meditation,
    required this.image,
  });

  factory RosaryStep.fromJson(Map<String, dynamic> json) {
    return RosaryStep(
      number: json['number'] ?? '',
      title: json['title'] ?? '',
      scripture: json['scripture'] ?? '',
      fruit: json['fruit'] ?? '',
      meditation: json['meditation'] ?? '',
      image: json['image'] ?? '',
    );
  }
}
