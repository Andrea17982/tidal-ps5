#include <stdio.h>
#include <string.h>
int main(int argc, char **argv) {
    unsigned char h[42];
    if (argc != 2) return 2;
    FILE *f = fopen(argv[1], "rb");
    if (!f) return 2;
    size_t n = fread(h, 1, sizeof h, f);
    fclose(f);
    if (n != sizeof h || memcmp(h, "fLaC", 4) || (h[4] & 127) ||
        h[5] || h[6] || h[7] != 34) return 1;
    unsigned hz = (h[18]<<12) | (h[19]<<4) | (h[20]>>4);
    unsigned channels = 1 + ((h[20]>>1)&7);
    unsigned bits = 1 + (((h[20]&1)<<4) | (h[21]>>4));
    unsigned long long samples = h[21]&15;
    for (int i=22; i<26; ++i) samples = samples*256 + h[i];
    printf("%u Hz, %u channels, %u bits, %llu samples/channel\n",
           hz, channels, bits, samples);
    return !(hz==44100 && channels==2 && bits==16 && samples==44100);
}
