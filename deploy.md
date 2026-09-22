npm run build
ssh root@156.155.250.142 "rm -rf /var/www/bakeitup/*"
scp -r .\out\* root@156.155.250.142:/var/www/bakeitup/
ssh root@156.155.250.142 "chmod -R a+rX /var/www/bakeitup"