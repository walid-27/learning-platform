%{
#include <stdio.h>
%}

%option noyywrap
%%

0           { printf("a"); }
01          { printf("b"); }
11          { printf("c"); }

\n          { printf("\n"); }
.                    ;

%%

int main(void) {
    printf("Exercice 3\n");
    yylex();
    return 0;
}