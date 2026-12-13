%{
#include <stdio.h>
%}

HH		(0[1-9]|1[0-2])
MM		([0-5][0-9])
SS		([0-5][0-9])
F		(AM|PM)

%option noyywrap
%%

{HH}:{MM}:{SS}[[:space:]]{F}   { printf("valide  : %s\n", yytext); }

.*                            { printf("invalide : %s\n", yytext); }

%%

int main() {
    printf("DEBUT \n");
    yylex();
    printf("FIN");
    return 0;
}