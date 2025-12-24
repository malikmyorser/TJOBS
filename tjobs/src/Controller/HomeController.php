<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * HomeController - Главный контроллер TJOBS
 * Отдаёт SPA-приложение на React
 */
class HomeController extends AbstractController
{
    #[Route('/', name: 'app_home', priority: 10)]
    public function index(): Response
    {
        return $this->render('home/index.html.twig');
    }

    #[Route('/app/{path}', name: 'app_spa', requirements: ['path' => '.*'])]
    public function spa(): Response
    {
        // Все роуты SPA обрабатываются React Router
        return $this->render('home/index.html.twig');
    }
}

