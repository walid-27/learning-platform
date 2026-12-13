%{
#include <stdio.h>
%}

ALNUM    [A-Za-z0-9]

%option noyywrap
%%

"@"[A-Za-z]({ALNUM}|_{ALNUM})*		{int len = yyleng;
					if (len <= 24) printf("valide  : %s\n", yytext);
					else printf("invalide: %s\n", yytext);
					}

.*   { printf("invalide: %s\n", yytext); }

%%

int main() {
    printf("DEBUT \n");
    yylex();
    printf("FIN");
    return 0;
}