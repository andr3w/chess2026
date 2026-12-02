sudo apt install apache2-utils

htpasswd  -b -c chess.htpasswd andrew password
htpasswd  -b chess.htpasswd brian password

In nginx conf

    location /chess{
        auth_basic "Chess";
        auth_basic_user_file /var/www/chess2026/chess.htpasswd;
        root /var/www/chess2026/;
    }
