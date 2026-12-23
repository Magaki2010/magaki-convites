CREATE TABLE IF NOT EXISTS site_content (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS invitation_content (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  video_url TEXT NOT NULL,
  final_image TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  maps_url TEXT NOT NULL,
  rsvp_url TEXT NOT NULL,
  gifts_url TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

INSERT OR IGNORE INTO site_content (key,value,updated_at) VALUES
('home', '{"eyebrow":"Convites que emocionam","title":"Seu evento começa antes da festa.","description":"Escolha um convite interativo com vídeo, confirmação de presença, localização no Maps e sugestões de presentes. Tudo com a personalidade da sua comemoração.","catalogTitle":"Escolha sua inspiração","catalogDescription":"Uma experiência bonita no celular e no WhatsApp.","contactEmail":"convites.interativos.magaki@hotmail.com","checkoutNotice":"Depois do pagamento, envie o comprovante e as informações da festa para receber seu convite personalizado.","deliveryNotice":"Entrega em até 2 dias úteis."}', datetime('now'));

INSERT OR IGNORE INTO invitation_content (slug,title,description,cover_image,video_url,final_image,audio_url,maps_url,rsvp_url,gifts_url,updated_at) VALUES
('evelly','Convite de 5 anos da Evelly!','Venha comemorar os 5 anos da Evelly!','./1.png','./2.mp4','./FINAL.png','./som.mp3','https://maps.app.goo.gl/e9XqTRuXGD5XgxWB8','https://api.whatsapp.com/send?phone=5531991928817','./presentes.png',datetime('now')),
('raissa','Convite de aniversário, Raissa!','15 anos!','../1.png','../2.mp4','../final.png','../blackswan.mp3','https://www.google.com/maps/place/Recanto+Verde+Espa%C3%A7o+Fest/','https://api.whatsapp.com/send?phone=5531989021151','../presentes.png',datetime('now'));
