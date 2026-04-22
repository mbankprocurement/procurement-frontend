import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function HeroSection() {
  return (
    <div className="bg-home-page bg-opacity-50 bg-cover bg-center bg-no-repeat bg-blend-luminosity">
      <Container>
        <div className="flex h-full items-center py-6">
          <div className="flex h-full w-1 flex-auto flex-col items-start justify-center">
            <img
              src="/logoV1.png"
              className="hidden w-full max-w-[410px] -translate-x-4 transform object-cover lg:block"
              alt="sp-logo"
            />
            <p className="text-muted-foreground text-justify text-lg leading-7 font-medium">
              М-Си-Эс Группийн нийлүүлэгчээр бүртгүүлж
              <br className="hidden md:block" />
              бидэнтэй хамтран ажиллахыг урьж байна.
            </p>
            <div className="mt-8 flex gap-4">
              <Link to="/register">
                <Button size="lg" className="min-w-[135px]">
                  Бүртгүүлэх
                </Button>
              </Link>
              <Link to="/login">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-foreground min-w-[135px]"
                >
                  Нэвтрэх
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden h-full w-1 flex-auto items-center gap-5 lg:flex">
            <img
              loading="lazy"
              className="h-auto max-h-[240px] rounded-lg object-contain"
              src="/images/LP2.webp"
              alt="Partner"
            />
            <div className="flex h-full flex-col items-center justify-center gap-5">
              <img
                loading="lazy"
                className="h-auto max-h-[240px] w-full max-w-[360px] rounded-lg object-contain"
                src="/images/LP4.webp"
                alt="Partner"
              />
              <img
                loading="lazy"
                className="h-auto max-h-[240px] w-full max-w-[360px] rounded-lg object-contain"
                src="/images/LP3.webp"
                alt="Partner"
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
