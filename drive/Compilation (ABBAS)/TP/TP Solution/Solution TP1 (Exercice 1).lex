%{
#include <stdio.h>
%}

%option noyywrap
%%

[+\-*/]                { printf("operateur: %s\n",yytext); }
A+                     { printf("Une suite de A:  %s\n",yytext); }
(ab){2,}               { printf("Deux ab ou plus:  %s\n",yytext); }
[A-Za-z0-9]{3}         { printf("Mot de longueur 3:  %s\n",yytext); }

[ \t\r\n]+             ;
.                      { printf("Non reconnu: %s\n", yytext); }

%%

int main() {
    printf("Exercice 1\n");
    yylex();
    return 0;
}
