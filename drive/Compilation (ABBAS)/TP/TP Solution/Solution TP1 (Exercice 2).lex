%{
#include <stdio.h>
%}

%option noyywrap
%%

[01]+                  { printf("Nombre binaire : %s\n", yytext); }
[0-9]+                 { printf("Nombre entier  : %s\n", yytext); }
[0-9]+\.[0-9]+          { printf("Nombre reel    : %s\n", yytext); }

[ \t\r\n]+             ;
.                      { printf("caractère ignorè : %s\n", yytext); }

%%

int main() {
    printf("Exercice 2\n");
    yylex();
    return 0;
}
