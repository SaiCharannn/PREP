from django.urls import path
from patterns.views import *

urlpatterns = [
    path('api/patterns/create', create_pattern),
    path('api/patterns/list', list_patterns),
    path('api/patterns/update/<str:pat_id>', update_pattern),
    path('api/patterns/delete/<str:pat_id>', delete_pattern),

    path('api/patterns/details/add', add_token),
    path('api/patterns/details/list', list_tokens),
    path('api/patterns/details/update/<int:token_id>', update_token),
    path('api/patterns/details/delete/<int:token_id>', delete_token),

    path('api/numbering/next', get_next_number),
    path('api/numbering/preview', preview_number),
    path('api/numbering/reset', reset_sequence),
]