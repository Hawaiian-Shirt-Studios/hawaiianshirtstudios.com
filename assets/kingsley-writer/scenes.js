// The same small, standalone script runs on the studio's static site.
// Silhouettes are traced in the 800 px source's coordinates, back to front.
// A closed path cuts a separate piece of paper. Positive depth is nearer.
;(() => {
  // prettier-ignore
  const scenes = {
    'paper-valley': [
      [0.25, 'M-5 160 Q242 130 325 119 Q363 112 403 127 Q467 106 494 111 L516 107 538 108 552 102 585 91 630 111 645 109 683 120 Q696 119 709 123 L805 159 V405 H-5Z'],
      [0.52, 'M-5 185 Q230 182 307 142 Q355 114 401 130 Q428 119 456 126 L488 131 C511 127 533 116 544 116 Q562 121 576 130 L618 143 638 147 661 142 695 130 709 123 Q722 118 734 111 Q769 94 805 94 V405 H-5Z'],
      [1, 'M-5 280 L260 282 C290 279 304 274 316 263 C353 234 385 226 457 221 C514 220 570 253 595 281 Q612 300 614 323 Q619 286 653 253 Q709 195 805 190 V405 H-5Z'],
    ],
    beacon: [
      // Leave the lighthouse and its beam together. The sea and two
      // intervening headlands move across the foot of the promontory.
      [0.32, 'M-5 235 Q90 238 188 241 L283 253 364 258 427 275 460 252 531 242 544 224 590 209 617 206 668 213 703 205 744 193 805 154 V405 H-5Z'],
      [0.66, 'M-5 360 L406 349 470 344 503 334 513 318 529 310 538 310 570 295 588 278 594 258 606 244 647 230 691 216 731 201 805 178 V405 H-5Z'],
      [1, 'M-5 400 H458 L479 377 495 369 532 377 548 370 556 356 570 354 581 334 598 326 608 331 627 296 647 293 664 267 702 258 737 242 763 234 805 212 V405 H-5Z'],
    ],
    adventure: [
      [0.35, 'M-5 172 L217 163 259 184 287 205 310 200 372 223 393 230 424 245 468 273 503 291 517 310 805 330 V405 H-5Z'],
      [1, 'M289 405 L361 373 372 363 422 355 470 336 505 321 527 293 550 287 575 266 598 255 606 241 612 241 618 224 624 225 623 196 629 195 630 182 637 179 644 181 645 186 651 190 652 208 646 212 649 229 659 233 669 240 678 238 702 254 729 274 754 277 805 307 V405Z'],
    ],
    fantasy: [
      [0.38, 'M-5 320 Q216 339 498 319 Q542 313 569 299 C605 289 644 282 653 251 L658 237 681 230 699 228 717 223 729 237 752 243 796 258 805 257 V405 H-5Z'],
      [0.95, 'M-5 286 L49 299 78 318 109 326 119 346 172 357 211 376 289 368 364 375 382 386 433 391 Q561 386 675 390 L805 392 V405 H-5Z'],
    ],
    historical: [
      [0.44, 'M805 188 L780 199 745 228 731 256 710 262 700 271 683 287 672 309 655 313 628 320 618 405 H805Z'],
      [1, 'M805 205 L792 205 781 216 785 245 784 284 773 296 765 306 744 312 734 309 703 315 682 320 660 321 652 339 700 357 744 367 806 371Z'],
    ],
    horror: [
      [0.38, 'M-5 350 L211 319 288 302 327 292 408 291 475 276 520 260 561 265 621 260 676 258 805 234 V405 H-5Z'],
      [0.86, 'M-5 405 L239 378 Q363 337 444 353 L514 366 589 348 635 326 658 318 688 289 694 265 709 252 720 191 734 170 742 127 737 93 705 69 685 51 661 34 637 27 689 36 676 0 805 -5 V405Z'],
    ],
    literary: [
      [0.46, 'M-5 -5 H629 Q606 85 564 128 L537 153 473 195 449 248 395 224 357 297 230 361 -5 389Z'],
      [0.92, 'M501 173 L511 172 514 177 Q543 167 566 174 L570 169 580 171 589 254 645 265 644 365 634 366 631 324 581 339 578 377 563 380 560 330 529 322 526 361 512 361 514 266Z M518 200 L521 217 568 210 567 196 Q542 194 518 200Z M524 233 L531 264 573 256 570 225Z M530 289 L530 311 558 317 558 298Z M583 299 L583 327 630 316 630 286Z'],
    ],
    'middle-grade': [
      [0.48, 'M-5 364 L329 353 443 347 460 343 466 328 481 332 483 320 490 308 486 301 499 295 508 295 505 311 506 337 580 319 653 307 805 320 V405 H-5Z'],
      [0.95, 'M-5 300 Q77 367 192 356 L297 389 406 380 491 400 602 383 636 354 664 368 675 340 713 349 764 330 773 303 805 299 V405 H-5Z'],
    ],
    mystery: [
      [0.5, 'M-5 -5 H488 L491 114 529 157 542 176 558 219 562 257 522 271 437 286 315 316 -5 351Z M730 -5 H805 V369 L725 318 733 204 729 155Z'],
      [0.94, 'M609 177 Q624 150 652 149 L668 144 Q699 149 713 184 L690 191 670 187 668 193 678 201 685 234 675 241 681 248 699 255 702 263 691 265 713 284 697 305 679 313 670 312 665 361 640 361 635 311 629 308 627 255 619 232 627 199 638 193 639 182Z'],
    ],
    romance: [
      [0.36, 'M-5 359 L162 330 181 346 235 345 243 323 280 326 288 336 322 330 326 343 440 347 505 357 805 346 V405 H-5Z'],
      [0.92, 'M509 -5 Q513 28 501 41 L487 118 496 177 Q465 201 445 239 L449 287 476 294 477 320 472 346 482 405 H805 V-5Z'],
    ],
    'science-fiction': [
      [0.42, 'M-5 313 L244 289 333 290 404 296 489 296 549 290 562 295 574 282 588 277 602 282 615 279 617 238 619 280 656 282 659 289 697 278 713 267 712 251 666 248 692 200 698 201 694 220 750 197 737 222 724 245 731 267 765 259 805 254 V405 H-5Z'],
      [0.72, 'M-5 394 L285 388 379 364 406 363 433 350 473 339 492 310 550 300 625 303 670 286 755 273 777 249 805 242 V405 H-5Z'],
      [1, 'M438 405 L513 380 561 363 588 340 635 330 679 309 724 293 764 270 805 253 V405Z'],
    ],
    'young-adult': [
      [0.36, 'M-5 248 L242 216 337 213 400 218 497 214 577 209 736 212 751 210 755 197 761 211 805 207 V405 H-5Z'],
      [0.91, 'M-5 370 L322 329 511 305 521 289 546 263 563 266 562 247 582 232 Q582 205 602 205 Q630 204 627 242 L632 244 648 226 655 223 Q635 188 665 183 Q703 175 698 219 L717 228 732 272 732 292 752 290 752 249 805 246 V405 H-5Z'],
    ],
    archive: [
      [0.34, 'M84 392 L399 335 714 510 713 523 313 615 303 613 84 402Z'],
      [0.68, 'M112 213 L407 156 421 160 701 392 687 402 Q673 436 679 472 L689 483 423 540 433 609 411 595 395 616 384 548 327 565 312 560 87 314 Q59 259 112 213Z'],
      [1, 'M329 249 L350 245 V217 A52 52 0 0 1 454 217 V229 L473 245 V339 L354 360 329 341Z M372 242 L432 232 V217 A30 30 0 0 0 372 217Z'],
    ],
  }

  // Prepare each plane once from the already decoded responsive image. On a
  // pointer move the compositor only translates the finished planes.
  function surface(width, height) {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = Math.round(height)
    canvas.setAttribute('aria-hidden', 'true')
    return canvas.getContext('2d')
  }

  async function cut(image, current) {
    const masks = scenes[image.dataset.scene]
    const height = image.dataset.scene === 'archive' ? 800 : 400
    // srcset density correction affects naturalWidth. Use the source pixels
    // for the whole illustration and a small working surface for hidden edges.
    const width = Number(/-(\d+)\.webp/.exec(image.currentSrc)?.[1]) || 800
    const ratio = width / 800
    const crisp = ['paper-valley', 'archive'].includes(image.dataset.scene)
    const back = surface(width, height * ratio)
    const edge = surface(800, height)
    back.scale(ratio, ratio)
    back.drawImage(image, 0, 0, 800, height)
    const layers = []
    for (const [depth, outline] of masks.slice().reverse()) {
      // Spread the one-time cutting work over the existing soft-focus entrance.
      await new Promise(requestAnimationFrame)
      if (!current()) return
      const piece = surface(width, height * ratio)
      const path = new Path2D(outline)
      piece.scale(ratio, ratio)
      // Paper has a sharp edge. Let mist, foliage and brushwork taper off.
      if (!crisp) {
        piece.shadowColor = '#000'
        piece.shadowBlur = ratio * 8
      }
      piece.fill(path, 'evenodd')
      piece.shadowBlur = 0
      piece.globalCompositeOperation = 'source-in'
      piece.drawImage(back.canvas, 0, 0, 800, height)
      piece.globalCompositeOperation = 'destination-over'
      piece.shadowColor = 'rgba(7, 5, 26, ' + (crisp ? 0.2 + depth * 0.33 : 0.07 + depth * 0.16) + ')'
      piece.shadowBlur = (crisp ? 8.3 : 14) * ratio * Math.sqrt(depth)
      piece.shadowOffsetX = -1.5 * ratio * Math.sqrt(depth)
      piece.shadowOffsetY = -3.4 * ratio * Math.sqrt(depth)
      piece.fill(path, 'evenodd')
      layers.unshift([piece.canvas, depth])

      // Extend neighbouring colours underneath the cut by 15 source units.
      // Only this narrow hidden seam can become exposed by relative travel.
      edge.globalCompositeOperation = 'copy'
      edge.drawImage(back.canvas, 0, 0, 800, height)
      edge.globalCompositeOperation = 'destination-out'
      edge.fill(path, 'evenodd')
      edge.lineWidth = 5
      edge.lineJoin = 'round'
      edge.stroke(path)
      edge.globalCompositeOperation = 'destination-over'
      for (const distance of [1, 2, 4, 8]) {
        edge.drawImage(edge.canvas, distance, 0)
        edge.drawImage(edge.canvas, -distance, 0)
        edge.drawImage(edge.canvas, 0, distance)
        edge.drawImage(edge.canvas, 0, -distance)
      }
      back.save()
      back.lineJoin = 'round'
      back.lineWidth = 2
      back.strokeStyle = back.createPattern(edge.canvas, 'no-repeat')
      back.stroke(path)
      back.clip(path, 'evenodd')
      back.drawImage(edge.canvas, 0, 0, 800, height)
      back.restore()
    }
    layers.unshift([back.canvas, 0.06])
    return layers
  }

  const motion = matchMedia(
    'screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)',
  )
  function start(section) {
    const controller = new AbortController()
    const options = { signal: controller.signal, passive: true }
    const image = section.querySelector('img[data-scene]')
    const elements = Array.from(section.querySelectorAll('[data-plane]'), (el) => [
      el,
      Number(el.dataset.plane),
    ])
    let layers = []
    let sourceURL = '',
      entering = true
    let x = -0.9,
      y = 0.55,
      targetX = 0,
      targetY = 0
    let last = 0,
      frame = 0,
      active = false,
      generation = 0

    function draw(time) {
      frame = 0
      const dt = last ? Math.min(50, time - last) : 16
      last = time
      const easing = 1 - Math.exp(-dt / (entering ? 405 : 145))
      x += (targetX - x) * easing
      y += (targetY - y) * easing
      const settled = Math.abs(targetX - x) + Math.abs(targetY - y) < 0.001
      if (settled) {
        x = targetX
        y = targetY
        last = 0
        entering = false
      }
      for (const [el, z] of layers) {
        el.style.transform = 'translate3d(' + -x * 1.45 * z + '%, ' + -y * 1.05 * z + '%, 0) scale(1.032)'
      }
      for (const [el, z] of elements) {
        el.style.translate = -x * z + 'px ' + -y * z * 0.52 + 'px'
      }
      if (!settled) schedule()
    }
    function schedule() {
      if (active && !frame) frame = requestAnimationFrame(draw)
    }
    function center() {
      targetX = targetY = 0
      schedule()
    }
    function point(event) {
      if (!active || event.pointerType === 'touch') return
      entering = false
      const rect = section.getBoundingClientRect()
      const limit = (n) => Math.min(1, Math.max(-1, n))
      targetX = limit(((event.clientX - rect.left) / rect.width) * 2 - 1)
      targetY = limit(((event.clientY - rect.top) / Math.min(rect.height, innerHeight)) * 2 - 1)
      schedule()
    }
    function clear() {
      for (const [layer] of layers) layer.remove()
      layers = []
      sourceURL = ''
    }
    async function prepare() {
      if (!active || !image?.naturalWidth || sourceURL === image.currentSrc) return
      const id = ++generation
      const url = image.currentSrc
      const current = () => active && id === generation && url === image.currentSrc
      try {
        await image.decode()
        if (!current()) return
        const next = await cut(image, current)
        if (!next || !current()) return
        const stack = document.createDocumentFragment()
        for (const [layer] of next) {
          Object.assign(layer.style, {
            position: 'absolute',
            inset: '0',
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          })
          stack.append(layer)
        }
        clear()
        layers = next
        sourceURL = url
        syncCrop()
        cancelAnimationFrame(frame)
        draw(performance.now())
        image.after(stack)
        for (const [layer] of layers) layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280 })
      } catch {
        // Decoding or compositing can fail. The static source stays in place.
        if (current()) clear()
      }
    }
    function syncCrop() {
      if (!layers.length) return
      const { objectPosition, objectFit } = getComputedStyle(image)
      for (const [layer] of layers) Object.assign(layer.style, { objectPosition, objectFit })
    }
    const viewport = new IntersectionObserver(([entry]) => {
      if (controller.signal.aborted) return
      active = entry.isIntersecting
      if (active) {
        prepare()
        schedule()
      } else {
        generation++
        cancelAnimationFrame(frame)
        frame = last = 0
        x = y = targetX = targetY = 0
        entering = false
      }
    })
    viewport.observe(section)
    window.addEventListener(
      'pagehide',
      () => {
        generation++
        clear()
      },
      options,
    )
    window.addEventListener(
      'pageshow',
      (event) => {
        if (event.persisted) prepare()
      },
      options,
    )
    image?.addEventListener('load', prepare, options)
    // Container queries can re-crop the source on a type-size change even
    // when the browser window stays the same size.
    const crop = image && new ResizeObserver(syncCrop)
    if (image) crop.observe(image)
    section.addEventListener('pointermove', point, options)
    section.addEventListener('pointerleave', center, options)
    section.addEventListener('pointercancel', center, options)
    window.addEventListener('blur', center, options)
    return () => {
      active = false
      controller.abort()
      cancelAnimationFrame(frame)
      viewport.disconnect()
      crop?.disconnect()
      clear()
      for (const [el] of elements) el.style.removeProperty('translate')
    }
  }

  function setup() {
    if (!motion.matches) return
    const sections = new Set()
    for (const el of document.querySelectorAll('img[data-scene], [data-plane]')) {
      const section = el.closest('[data-stage], section')
      if (section) sections.add(section)
    }
    const stops = Array.from(sections, start)
    motion.addEventListener('change', () => stops.forEach((stop) => stop()), { once: true })
  }
  if (window.IntersectionObserver && window.ResizeObserver && window.Path2D) {
    setup()
    motion.addEventListener('change', setup)
  }
})()
