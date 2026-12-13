%{
#include <stdio.h>
%}

OCTET     	([1-9]?[0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5])

%option noyywrap
%%

^{OCTET}\.{OCTET}\.{OCTET}\.{OCTET}$    { printf("Valide"); }

.*                                      { printf("Invalide"); }

%%

int main() {
    printf("Exercice 4\n");
    yylex();
    return 0;
}