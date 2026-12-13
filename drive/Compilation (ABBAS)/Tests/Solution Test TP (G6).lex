%{
	#include <stdio.h>
	int cptB = 0; int cptH=0 ;
%}


%option noyywrap
%%

"/exit"			{	printf("BIN= %d, HEX= %d \n", cptB, cptH);
				return 0;
			}

"/"[a-zA-Z]+		{	char *mot = yytext ;
				for (int i=1; i<yyleng; i++){
					if (mot[i] == 'a' || mot[i] == 'e' || mot[i] == 'i' || mot[i] == 'o' || mot[i] == 'u' || mot[i] == 'y' ) 
						mot[i] = '*' ;
				}
			 	printf("%s \n", mot + 1) ;
			}

b[0-1]+			{	cptB++;
				printf("BIN\n");
			}

[0-9a-fA-F]+x		{	cptH = cptH +1 ;
				printf("HEX\n");
			}

.			;

%%

int main(){
	printf("DEBUT\n");
	yylex();
	printf("FIN\n");

return 0;
}