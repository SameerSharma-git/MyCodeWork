#include<stdio.h>

int** returnAddress(int* pointer) {
    return &pointer;
}

void main() {
    int a = 90;
    int *p = &a;
    printf("a is %d\n", *&a);
    printf("p is %p\n", p);
    printf("p is %u\n", p);
    printf("p is %p\n", returnAddress(p));
    printf("p is %u\n", returnAddress(p));
}