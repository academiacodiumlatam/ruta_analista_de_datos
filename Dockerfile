FROM nginx:alpine

# Landing estática tal cual la envía Kevin (zip completo)
COPY site/ /usr/share/nginx/html/

# Seguimiento propio (fuera del zip): se inyecta antes de </head>
COPY tracking/tiktok.js /usr/share/nginx/html/tiktok.js
RUN grep -q '</head>' /usr/share/nginx/html/index.html \
 && sed -i 's#</head>#<script src="tiktok.js" defer></script>\n</head>#' /usr/share/nginx/html/index.html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
