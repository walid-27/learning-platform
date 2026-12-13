%{
#include <stdio.h>
%}

HH		([0-1][0-9]|2[0-3])
MM		([0-5][0-9])
SS		([0-5][0-9])

%option noyywrap
%%

{HH}:{MM}:{SS}		{ printf("valide :  %s\n", yytext); }

.*			{ printf("invalide: %s\n", yytext); }

%%

int main() {
    printf("DEBUT \n");
    yylex();
    printf("FIN \n");
    return 0;
}