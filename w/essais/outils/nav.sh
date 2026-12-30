# nav.sh commande… : navigateur d'essai pour soi seul, premier arrivé premier servi (9 min d'attente au plus)
D=C:/valberg/travail
V=$(python -I $D/navq.py "${NAVK:-${k:-X$$}}" nav 1 545) || { echo "navigateur occupé : relance la même commande dans la minute, ta place est gardée"; exit 75; }
trap 'rmdir "$V" 2>/dev/null' EXIT; "$@"
