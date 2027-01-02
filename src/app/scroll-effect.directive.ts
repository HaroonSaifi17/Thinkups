import { Directive, ElementRef, OnDestroy, OnInit } from '@angular/core'

@Directive({
  selector: '[appScrollEffect]',
})
export class ScrollEffectDirective implements OnInit, OnDestroy {
  constructor(private element: ElementRef) { }

  private intersectionObserver?: IntersectionObserver

  ngOnDestroy() {
    this.intersectionObserver?.disconnect()
  }

  ngOnInit() {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const options = {
      rootMargin: '0px 0px -200px 0px',
      threshold: 0,
    }
    const callback = (entries: any) => {
      entries.forEach((entry: any) => {
        entry.target.classList.add("scroll-effect");
        entry.target.classList.add("scroll-effect-anmtn");
        if (entry.isIntersecting) {
          entry.target.classList.remove("scroll-effect");
          this.intersectionObserver?.unobserve(entry.target)
        }
      })
    }
    this.intersectionObserver = new IntersectionObserver(callback, options)
    this.intersectionObserver.observe(this.element.nativeElement)
  }
}
